import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Section } from '@/components/section'
import loginIcon from '@iconify/icons-lucide/log-in'

export default function MemberLogin() {
  return (
    <Section
      id="member-login"
      className="watercolor bg-accent py-20 text-center sm:py-24"
      innerAlign="content"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-accent3"
        margin="mb-4"
      >
        Students, welcome back
      </Label>
      <Heading
        as="h2"
        color="text-accent3"
        fontSize="text-4xl sm:text-6xl"
        fontWeight="font-normal"
        textAlign="text-center"
        margin="mb-6"
      >
        Already a member?
      </Heading>
      <Paragraph
        color="text-accent3"
        textAlign="text-center"
        margin="mb-10"
        className="mx-auto max-w-xl"
      >
        Log in to your course dashboard to pick up where you left off, download
        your templates and join this month&apos;s live Q&amp;A.
      </Paragraph>
      <Button
        href="https://members.heartonhand.com"
        variant="brand"
        icon={loginIcon}
        iconPlacement="after"
        className="bg-accent2 text-accent3 hover:bg-accent2-light"
      >
        Click here to log in
      </Button>
    </Section>
  )
}
