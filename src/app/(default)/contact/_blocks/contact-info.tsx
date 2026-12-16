import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'
import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Grid } from '@/components/grid'
import { CardContact } from '@/components/card-contact'
import mailIcon from '@iconify/icons-lucide/mail'
import instagramIcon from '@iconify/icons-mdi/instagram'
import micIcon from '@iconify/icons-lucide/mic'
import loginIcon from '@iconify/icons-lucide/log-in'

export default function ContactInfo() {
  return (
    <Section className="watercolor relative bg-accent4 py-20 md:py-30">
      <Columns
        gap="gap-10 lg:gap-20"
        cols="grid-cols-1 lg:grid-cols-[2fr_3fr]"
        reverseColumns={false}
        align="items-start"
      >
        <Column>
          <Heading
            as="h2"
            fontWeight="font-normal"
            color="text-contrast-dark"
          >
            Other ways to reach me
          </Heading>
          <Paragraph color="text-contrast-dark">
            Questions about a course, a podcast idea, or just want to tell me
            about your shop? I read every message and reply within two working
            days. Students can find course help inside the member area too.
          </Paragraph>
        </Column>
        <Column>
          <Grid
            cols="grid-cols-1"
            gap="gap-6"
          >
            <CardContact
              className="group"
              href="mailto:hello@heartonhand.com"
              heading="Email"
              text="hello@heartonhand.com"
              icon={mailIcon}
              iconColor="text-accent bg-accent3 group-hover:bg-accent3-dark"
            />
            <CardContact
              href="https://instagram.com/heartonhand"
              heading="Instagram"
              text="@heartonhand"
              icon={instagramIcon}
            />
            <CardContact
              href="/podcast"
              heading="Be a podcast guest"
              text="Share your story with other makers"
              icon={micIcon}
            />
            <CardContact
              href="/courses#member-login"
              heading="Course help"
              text="Log in to the member area"
              icon={loginIcon}
            />
          </Grid>
        </Column>
      </Columns>
    </Section>
  )
}
