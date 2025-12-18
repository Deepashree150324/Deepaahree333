import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { getScholarshipById } from '@/data/scholarships';
import { useToast } from '@/hooks/use-toast';
import {
  User,
  GraduationCap,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

type Step = 'personal' | 'education' | 'review';

const steps: Step[] = ['personal', 'education', 'review'];

const Apply = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  const scholarship = id ? getScholarshipById(id) : undefined;
  const [currentStep, setCurrentStep] = useState<Step>('personal');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    category: '',
    aadhaar: '',
    pincode: '',
    address: '',
    state: '',

    educationLevel: '',
    yearOfStudy: '',
    institution: '',
    course: '',
    rollNumber: '',
    percentage: '',

    declaration: false,
  });

  const stepIndex = steps.indexOf(currentStep);

  const handleChange = (key: string, value: string | boolean) =>
    setFormData(prev => ({ ...prev, [key]: value }));

  const next = () =>
    stepIndex < steps.length - 1 &&
    setCurrentStep(steps[stepIndex + 1]);

  const back = () =>
    stepIndex > 0 &&
    setCurrentStep(steps[stepIndex - 1]);

  const submit = () => {
    toast({
      title: 'Application Submitted',
      description: 'Your scholarship application has been submitted successfully.',
    });
    navigate('/status');
  };

  if (!scholarship) {
    return (
      <Layout>
        <div className="text-center py-20">
          <h1 className="text-xl font-bold">Scholarship Not Found</h1>
          <Link to="/scholarships">
            <Button className="mt-4">Back</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="bg-muted/30 py-10">
        <div className="container mx-auto px-4 max-w-4xl">

          {/* STEPPER */}
          <div className="flex justify-between items-center mb-10">
            {steps.map((step, i) => (
              <div key={step} className="flex-1 flex items-center">
                <div
                  className={`h-10 w-10 flex items-center justify-center rounded-full border-2
                  ${i <= stepIndex ? 'bg-primary text-white border-primary' : 'border-muted-foreground text-muted-foreground'}`}
                >
                  {step === 'personal' && <User size={18} />}
                  {step === 'education' && <GraduationCap size={18} />}
                  {step === 'review' && <CheckCircle size={18} />}
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-1 ${i < stepIndex ? 'bg-primary' : 'bg-border'}`} />
                )}
              </div>
            ))}
          </div>

          {/* FORM CARD */}
          <div className="bg-card border rounded-xl shadow-sm p-8 space-y-6">

            {/* PERSONAL DETAILS */}
            {currentStep === 'personal' && (
              <>
                <h2 className="text-xl font-semibold">Personal Information</h2>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Full Name *</Label>
                    <Input placeholder="Enter your full name" onChange={e => handleChange('fullName', e.target.value)} />
                  </div>
                  <div>
                    <Label>Email *</Label>
                    <Input type="email" placeholder="you@email.com" onChange={e => handleChange('email', e.target.value)} />
                  </div>
                  <div>
                    <Label>Mobile *</Label>
                    <Input placeholder="+91 XXXXXXXXXX" onChange={e => handleChange('phone', e.target.value)} />
                  </div>
                  <div>
                    <Label>Date of Birth *</Label>
                    <Input type="date" onChange={e => handleChange('dob', e.target.value)} />
                  </div>
                  <div>
                    <Label>Gender *</Label>
                    <Select onValueChange={v => handleChange('gender', v)}>
                      <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Category *</Label>
                    <Select onValueChange={v => handleChange('category', v)}>
                      <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="SC">SC</SelectItem>
                        <SelectItem value="ST">ST</SelectItem>
                        <SelectItem value="OBC">OBC</SelectItem>
                        <SelectItem value="General">General</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Aadhaar *</Label>
                    <Input placeholder="XXXX XXXX XXXX" onChange={e => handleChange('aadhaar', e.target.value)} />
                  </div>
                  <div>
                    <Label>Pincode *</Label>
                    <Input placeholder="XXXXXX" onChange={e => handleChange('pincode', e.target.value)} />
                  </div>
                </div>

                <div>
                  <Label>Full Address *</Label>
                  <Textarea placeholder="Enter complete address" onChange={e => handleChange('address', e.target.value)} />
                </div>
              </>
            )}

            {/* EDUCATION */}
            {currentStep === 'education' && (
              <>
                <h2 className="text-xl font-semibold">Education Details</h2>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Education Level *</Label>
                    <Select onValueChange={v => handleChange('educationLevel', v)}>
                      <SelectTrigger><SelectValue placeholder="Select level" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Class 11">Class 11</SelectItem>
                        <SelectItem value="Class 12">Class 12</SelectItem>
                        <SelectItem value="UG">Undergraduate</SelectItem>
                        <SelectItem value="PG">Postgraduate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Year of Study *</Label>
                    <Input placeholder="Select year" onChange={e => handleChange('yearOfStudy', e.target.value)} />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Institution Name *</Label>
                    <Input placeholder="School / College / University" onChange={e => handleChange('institution', e.target.value)} />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Course / Stream *</Label>
                    <Input placeholder="e.g. B.Tech CSE" onChange={e => handleChange('course', e.target.value)} />
                  </div>
                  <div>
                    <Label>Roll Number *</Label>
                    <Input onChange={e => handleChange('rollNumber', e.target.value)} />
                  </div>
                  <div>
                    <Label>Previous Percentage *</Label>
                    <Input placeholder="e.g. 85.5" onChange={e => handleChange('percentage', e.target.value)} />
                  </div>
                </div>
              </>
            )}

            {/* REVIEW */}
            {currentStep === 'review' && (
              <>
                <h2 className="text-xl font-semibold">Review & Submit</h2>

                <div className="text-sm space-y-2">
                  <p><b>Name:</b> {formData.fullName}</p>
                  <p><b>Email:</b> {formData.email}</p>
                  <p><b>Institution:</b> {formData.institution}</p>
                </div>

                <div className="flex items-start gap-3 mt-4">
                  <Checkbox checked={formData.declaration} onCheckedChange={v => handleChange('declaration', Boolean(v))} />
                  <p className="text-sm text-muted-foreground">
                    I confirm that the above information is correct.
                  </p>
                </div>
              </>
            )}

            {/* NAV BUTTONS */}
            <div className="flex justify-between pt-4 border-t">
              <Button variant="outline" onClick={back} disabled={stepIndex === 0}>
                <ArrowLeft className="h-4 w-4 mr-1" /> Back
              </Button>

              {currentStep === 'review' ? (
                <Button disabled={!formData.declaration} onClick={submit}>
                  Submit Application
                </Button>
              ) : (
                <Button onClick={next}>
                  Continue <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              )}
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Apply;
