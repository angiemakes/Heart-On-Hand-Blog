import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Section } from '@/components/section'
import {
  Form,
  FormInput,
  FormTextArea,
  FormButton,
  FormProtection,
} from '@/components/form'

export default function Signup() {
  return (
    <Section
      id="get-freebie"
      className="bg-body2 py-24 sm:py-32"
      innerAlign="content"
    >
      <Heading
        as="h2"
        fontSize="text-4xl sm:text-6xl"
        fontWeight="font-normal"
        textAlign="text-center"
        margin="mb-6"
      >
        Where should I send it?
      </Heading>
      <Paragraph
        textAlign="text-center"
        margin="mb-12"
        className="mx-auto max-w-xl"
      >
        Tell me which freebie you&apos;d like (or your quiz score) and I&apos;ll
        email it over, along with my weekly letter. Unsubscribe any time.
      </Paragraph>
      <div className="mx-auto max-w-xl">
        <Form>
          <FormInput
            name="emailSubject"
            defaultValue="Freebie request"
            label="Email Subject"
            hidden
          />
          <FormInput
            name="firstName"
            type="text"
            placeholder="First name*"
            label="First name"
            required
          />
          <FormInput
            name="email"
            type="email"
            placeholder="Email*"
            label="Email"
            required
          />
          <FormTextArea
            name="message"
            placeholder="Which freebie would you like, or what was your quiz score?"
            rows={3}
            label="Freebie or quiz score"
          />
          <FormProtection />
          <FormButton
            name="submit"
            label="Send it to me"
          />
        </Form>
      </div>
    </Section>
  )
}
