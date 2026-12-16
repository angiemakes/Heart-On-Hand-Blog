import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'
import { Heading } from '@/components/heading'
import {
  Form,
  FormInput,
  FormTextArea,
  FormButton,
  FormProtection,
} from '@/components/form'
import { Image } from '@/components/image'
import { Span } from '@/components/span'

export default function ContactForm() {
  return (
    <Section className="py-20 md:py-30 bg-body2 relative">
      <Columns
        reverseColumns={false}
        align="items-start"
      >
        <Column className="mb-10">
          <Heading
            as="h1"
            fontWeight="font-normal"
          >
            Let&apos;s talk
          </Heading>
          <Form>
            <FormInput
              name="emailSubject"
              defaultValue="Contact Form"
              label="Email Subject"
              hidden
            />
            <FormInput
              name="email"
              type="email"
              placeholder="Email*"
              label="Email"
              required
            />
            <FormInput
              name="name"
              type="text"
              placeholder="Your name*"
              label="Name"
              required
            />
            <FormInput
              name="subject"
              type="text"
              placeholder="Subject*"
              label="Subject"
              required
            />
            <FormTextArea
              name="message"
              placeholder="What’s on your mind?*"
              rows={4}
              label="Message"
              required
            />
            <FormProtection />
            <FormButton
              name="submit"
              label="Send Message"
            />
          </Form>
        </Column>
        <Column className="aspect-[8/9] relative">
          <Image
            src="https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg"
            width={1400}
            height={2100}
            alt="The founder of Heart On Hand, smiling"
            className="object-cover object-top absolute inset-0 w-full h-full"
            lazy={false}
          />
          <div className="absolute -bottom-8 -left-4 z-30 flex h-32 w-32 -rotate-12 flex-col items-center justify-center rounded-full bg-accent6 text-center sm:-left-8 sm:h-36 sm:w-36">
            <Span
              fontSize="text-[11px]"
              color="text-contrast-dark"
              className="font-bold tracking-[0.2em] uppercase"
            >
              Write anytime
            </Span>
            <Span
              fontSize="text-3xl"
              color="text-contrast-dark"
              className="font-heading italic"
            >
              say hi
            </Span>
          </div>
        </Column>
      </Columns>
    </Section>
  )
}
