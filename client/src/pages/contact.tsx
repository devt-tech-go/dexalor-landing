import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { SEO } from "@/components/seo";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { MapPin, Mail, Building2, Loader2 } from "lucide-react";
import { insertContactMessageSchema } from "@shared/schema";

const contactFormSchema = insertContactMessageSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      const res = await apiRequest("POST", "/api/contact", data);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Message sent", description: "We'll get back to you as soon as possible." });
      form.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(data);
  };

  return (
    <div>
      <SEO
        title="Contact Us - DEXALOR LTD | Belfast, Northern Ireland"
        description="Get in touch with DEXALOR LTD for software development, e-commerce solutions, and IT consultancy services in Belfast, Northern Ireland."
      />

      <section className="border-b border-border bg-foreground text-background">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] opacity-50">Get In Touch</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl" data-testid="text-contact-heading">
            Contact us.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed opacity-60" data-testid="text-contact-description">
            Have a project in mind or need technical consultancy? We'd be happy to discuss how we can help.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-xl font-bold" data-testid="text-form-heading">Send us a message</h2>
            <p className="mt-2 text-sm text-muted-foreground">Fill out the form below and we'll respond within two business days.</p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-6" data-testid="form-contact">
                <div className="grid gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Smith" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@company.com" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <FormControl>
                        <Input placeholder="Project enquiry" {...field} data-testid="input-subject" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your project or requirements..."
                          className="min-h-[160px] resize-none"
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" disabled={mutation.isPending} data-testid="button-submit-contact">
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </Form>
          </div>

          <div className="space-y-8 lg:col-span-2">
            <div data-testid="card-contact-email">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/5 text-primary">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">Email</h3>
              <p className="mt-1 text-sm text-muted-foreground" data-testid="text-contact-email">info@dexalor.com</p>
            </div>

            <div data-testid="card-contact-office">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/5 text-primary">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">Registered Office</h3>
              <address className="mt-1 text-sm leading-relaxed text-muted-foreground not-italic" data-testid="text-contact-address">
                Office 1276, 92 Castle Street<br />
                Belfast, Northern Ireland<br />
                United Kingdom, BT1 1HE
              </address>
            </div>

            <div data-testid="card-contact-location">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/5 text-primary">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">Location</h3>
              <Card className="mt-3">
                <CardContent className="p-0">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2312.0!2d-5.932!3d54.5988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4861093280aae845%3A0xa0b11370be29fc15!2s92%20Castle%20St%2C%20Belfast%20BT1%201HE%2C%20UK!5e0!3m2!1sen!2sus!4v1"
                    width="100%"
                    height="220"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="DEXALOR LTD Office Location"
                    data-testid="map-belfast"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
