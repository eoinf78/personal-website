import { Card, Heading } from "@/components";
import { AnimatedSection } from "./AnimatedSection"


export const AboutMeBlock = () => {
  return <AnimatedSection id="aboutme">
    <div className="Block__container">
      <div className="Column">
        <div data-animate="intro" className="Photo">
          <picture>
            <img
              src="/images/eoin_fanning_profile.jpg"
              alt="Eoin Fanning Profile"
            />
          </picture>
        </div>
        <div data-animate="intro">
          <Heading size="section" level={2} text="About me"/>
          <p className="Block__body">Originally from Waterford in Ireland, I moved to Perth, Western Australia, in 2010 after exploring the country on a working holiday. I&apos;m a married dad of two daughters, and when I&apos;m not at a keyboard you&apos;ll find me on the tennis court, in the gym, or watching a movie or binging a TV show.</p>
          <p>I&apos;ve always loved to travel, from climbing the Sydney Harbour Bridge to skydiving and caving in New Zealand, hiking volcanoes in Indonesia and taking a boat ride under Niagara Falls. If you&apos;d like to talk about a project or role, get in touch.</p>
        </div>
      </div>
    </div>
  </AnimatedSection>
}