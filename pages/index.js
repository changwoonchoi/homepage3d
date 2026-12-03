import React, { useState } from 'react';
import NextLink from 'next/link'
import {
  Link,
  Container,
  Heading,
  Box,
  // SimpleGrid,
  List,
  ListItem,
  chakra,
  Collapse,
  useColorModeValue,
} from '@chakra-ui/react'
import { ChevronDownIcon, ChevronUpIcon } from '@chakra-ui/icons'
import Paragraph from '../components/paragraph'
import { BioSection, BioYear } from '../components/bio'
import Layout from '../components/layouts/article'
import Section from '../components/section'
// import { GridItem } from '../components/grid-item'
import { IoLogoGithub, IoLogoLinkedin, IoMailUnread, IoDocumentAttach, IoSchool } from 'react-icons/io5'
import Image from 'next/image'
// import Script from 'next/script'
import LogoBanner from '../components/logobanner'
// import { SketchHeading, SketchHighlight, SketchButton, SketchUnderline, SketchPhoto } from '../components/sketch'
import { SketchHeading, SketchButton, SketchUnderline, SketchPhoto } from '../components/sketch'

const ProfileImage = chakra(Image, {
  shouldForwardProp: prop => ['width', 'height', 'src', 'alt'].includes(prop)
})

const Home = () => {
  const [showOldNews, setShowOldNews] = useState(false);
  const [showMap, setShowMap] = useState(false);
  // plain 'darkred' all but vanishes against the dark canvas
  const accentInk = useColorModeValue('#8f2d2d', '#e08a8a');
  return (
  <Layout>
    <Container>

      <Box display={{ lg: 'flex' }}>
        <Box flexGrow={1}>
          <Heading as="h2" variant="page-title">
            Changwoon Choi
          </Heading>
          <p><b>Ph.D. Student</b> <br/>Seoul National University</p>
        </Box>
        <Box
          flexShrink={0}
          mt={{ base: 4, md: 0 }}
          ml={{ md: 6 }}
          textAlign="center"
        >
          <SketchPhoto size={150}>
            <ProfileImage
              src="/images/changwoon.jpeg"
              alt="Profile image"
              width="150"
              height="150"
            />
          </SketchPhoto>
        </Box>
      </Box>

      <Section delay={0.1}>
        <SketchHeading>About me</SketchHeading>
        <Paragraph>
          I&apos;m a <span style={{ color: accentInk, fontStyle: 'italic'}}>final-year</span> PhD student in the ECE department at Seoul National University, advised by Prof.{' '}
          <Link as={NextLink} href="https://3d.snu.ac.kr" passHref scroll={false}>
            Young Min Kim
          </Link>
          .
          Recently, I was a research scientist intern at {' '}
          <Link as={NextLink} href="https://about.meta.com/realitylabs/" passHref scroll={false} target="_blank">
            Meta Reality Labs
          </Link>
          .
          Prior to this, I was a visiting researcher at {' '}
          <Link as={NextLink} href="https://cseweb.ucsd.edu/~haosu/" passHref scroll={false} target="_blank">
            UCSD
          </Link>
          &nbsp;and a research intern at{' '}
          <Link as={NextLink} href="https://www.navercloudcorp.com/" passHref scroll={false} target="_blank">
            NAVER Cloud
          </Link>
          &nbsp;.
          I also obtained my Bachelor&apos;s degree from Seoul National University.
        </Paragraph>
        <Box height="0.3em"></Box>
        <Paragraph>
          My research is focused on 3D computer vision and graphics.
          Currently, I am working on 3D reconstruction and neural rendering, ranging from photorealistic reconstruction to more conceptual and abstract representations.
        </Paragraph>
        <Box height="0.3em"></Box>
        <Paragraph>
          Please feel free to reach out if you are interested in my work or potential collaborations!
        </Paragraph>
        <Box align="center" my={6}>
          <SketchButton
            as={NextLink}
            href="/publications"
            scroll={false}
            strokeWidth={2.2}
            fontSize={19}
            px={6}
            py={2}
            sx={{ '--drawably-ink': 'var(--drawably-accent)' }}
          >
            Publications
          </SketchButton>
        </Box>
      </Section>


      <Section delay={0.2}>
        <SketchHeading>News</SketchHeading>
        <BioSection>
          <BioYear>2026.11</BioYear>
          Selected as a <Link as={NextLink} href="https://research.google/programs-and-events/phd-fellowship/recipients/?filtertab=2026" passHref scroll={false} target="_blank">Google PhD Fellow</Link> in Machine Perception!
          (<Link as={NextLink} href="https://eng.snu.ac.kr/communication/promotion/news?md=v&bbsidx=8529" passHref scroll={false} target="_blank">press 1</Link>,&nbsp;
          <Link as={NextLink} href="https://blog.google/intl/ko-kr/company-news/inside-google/phd-fellowship-2026-changwoon/" passHref scroll={false} target="_blank">press 2</Link>)
        </BioSection>
        <BioSection>
          <BioYear>2026.09</BioYear>
          Check out our new <Link as ={NextLink} href="https://mkjjang3598.github.io/Scene-Retargeting/" passHref scroll={false} target="_blank">work</Link>&nbsp;on indoor scene retargeting!
        </BioSection>
      </Section>
      <Section delay={0.3}>
        <Heading
          as="h3"
          variant="section-subtitle"
          cursor="pointer"
          onClick={() => setShowOldNews(!showOldNews)}
          display="flex"
        >
          <SketchUnderline>Old News</SketchUnderline>
          {showOldNews ? <ChevronUpIcon /> : <ChevronDownIcon />}
        </Heading>
        <Collapse in={showOldNews} animateOpacity>
          <BioSection>
            <BioYear>2026.08</BioYear>
            Our work on continuous-time dynamic 3D reconstruction with event streams has been accepted to BMVC!
          </BioSection>
          <BioSection>
            <BioYear>2026.08</BioYear>
            I&apos;m attending KCCV. See you at Busan!
          </BioSection>
          <BioSection>
            <BioYear>2026.07</BioYear>
            I&apos;m attending KCGS. See you at Yeosu!
          </BioSection>
          <BioSection>
            <BioYear>2026.05</BioYear>
            Selected as an <Link as={NextLink} href="./miscs/cvpr26_outstanding_reviewer.pdf" passHref scroll={false} target="_blank">outstanding reviewer</Link> for CVPR 2026!
          </BioSection>
          <BioSection>
            <BioYear>2026.04</BioYear>
            Our <Link as={NextLink} href="https://changwoonchoi.github.io/GeoStyle/" passHref scroll={false} target="_blank">geometric mesh stylization work</Link>
            &nbsp;has been accepted to CVPR 2026. See you at Denver!
          </BioSection>
          <BioSection>
            <BioYear>2026.04</BioYear>
            Selected as a finalist for the <Link as={NextLink} href="https://www.meshy.ai/blog/fellowship-2026#finalists" passHref scroll={false} target="_blank">2026 Meshy Fellowship Program</Link>!
          </BioSection>
          <BioSection>
            <BioYear>2026.04</BioYear>
            <Link as={NextLink} href="https://excellgen.github.io/" passHref scroll={false} target="_blank">ExCellGen</Link>
            &nbsp;won an honorable mention award at the CVM conference!
          </BioSection>
          <BioSection>
            <BioYear>2026.03</BioYear>
            <Link as={NextLink} href="https://excellgen.github.io/" passHref scroll={false} target="_blank">ExCellGen</Link> has been accepted to&nbsp;
            <Link as={NextLink} href="https://iccvm.org/2026/index.htm" passHref scroll={false} target="_blank">CVM</Link>
            &nbsp;as a journal track, see you at Seoul!
          </BioSection>
          <BioSection>
            <BioYear>2026.01</BioYear>
            A paper about geometry and observation-aware 3D scene reconstruction accepted to IEEE VR (poster).
          </BioSection>
          <BioSection>
            <BioYear>2026.01</BioYear>
            I&apos;m attending IPIU. See you at Jeju!
          </BioSection>
          <BioSection>
            <BioYear>2025.11</BioYear>
            I gave a talk at&nbsp;
            <Link as={NextLink} href="https://studios.disneyresearch.com/" passHref scroll={false} target="_blank">Disney Research|Studios</Link>
            !
          </BioSection>
          <BioSection>
            <BioYear>2025.06</BioYear>
            <Link as={NextLink} href="https://changwoonchoi.github.io/HCP" passHref scroll={false} target="_blank">Humans as a Calibration Pattern</Link>
            &nbsp;has been accepted to ICCV 2025!
          </BioSection>
          <BioSection>
            <BioYear>2025.05</BioYear>
            I&apos;ll be joining {' '}
            <Link as={NextLink} href="https://about.meta.com/realitylabs/" passHref scroll={false} target="_blank">
              Meta Reality Labs
            </Link>
            &nbsp;in London as a research scientist intern!
          </BioSection>
          <BioSection>
            <BioYear>2025.04</BioYear>
            I gave a talk at Seoul Science High School, from which I graduated 11 years ago!
          </BioSection>
          <BioSection>
            <BioYear>2025.03</BioYear>
            <Link as={NextLink} href="https://jaeah.me/liv3stroke_web" passHref scroll={false} target="_blank">Liv3Stroke</Link>
            &nbsp;has been accepted to CVPR 2025!
          </BioSection>
          <BioSection>
            <BioYear>2025.01</BioYear>
            I received a SNU INMC Young Researcher Award!
          </BioSection>
          <BioSection>
            <BioYear>2024.10</BioYear>
            I&apos;m attending ECCV 2024. See you at Milano!
          </BioSection>
          <BioSection>
            <BioYear>2024.07</BioYear>
            I&apos;m attending SIGGRAPH 2024. See you at Denver!
          </BioSection>
          <BioSection>
            <BioYear>2023.12</BioYear>
            I&apos;m joining NAVER Cloud (CLOVA) as a research intern.
          </BioSection>
          <BioSection>
            <BioYear>2023.10</BioYear>
            I&apos;m attending Pacific Graphics 2023. See you at Daejeon!
          </BioSection>
          <BioSection>
            <BioYear>2023.06</BioYear>
            I&apos;m attending CVPR 2023. See you at Vancouver!
          </BioSection>
          <BioSection>
            <BioYear>2023.05</BioYear>
            Visiting UC San Diego as a visiting graduate student, hosted by Hao Su.
          </BioSection>
        </Collapse>
      </Section>

      <Section delay={0.2}>
        <SketchHeading>Info</SketchHeading>
        <List spacing={2}>
          <ListItem>
            <SketchButton
              as="a"
              href="mailto: hello@changwoon.info"
              target="_blank"
              leftIcon={<IoMailUnread/>}
            >
              e-mail
            </SketchButton>
          </ListItem>
          <ListItem>
            <SketchButton
              as="a"
              href="CV_Changwoon.pdf"
              target="_blank"
              leftIcon={<IoDocumentAttach/>}
            >
              Curriculum Vitae
            </SketchButton>
          </ListItem>
          <ListItem>
            <SketchButton
              as="a"
              href="https://github.com/changwoonchoi"
              target="_blank"
              leftIcon={<IoLogoGithub />}
            >
              GitHub
            </SketchButton>
          </ListItem>
          <ListItem>
            <SketchButton
              as="a"
              href="https://scholar.google.com/citations?user=DmPZo4QAAAAJ"
              target="_blank"
              leftIcon={<IoSchool />}
            >
              Google Scholar
            </SketchButton>
          </ListItem>
          <ListItem>
            <SketchButton
              as="a"
              href="https://www.linkedin.com/in/changwoon-choi-0bbb311a1/"
              target="_blank"
              leftIcon={<IoLogoLinkedin />}
            >
              LinkedIn
            </SketchButton>
          </ListItem>
        </List>
      </Section>

      <Section delay={0.2}>
        <SketchHeading>Education</SketchHeading>
        <BioSection>
          <BioYear>2020.09 - Present</BioYear>
          M.S./Ph.D., Seoul National University, ECE, advised by {' '}
          <Link as={NextLink} href="https://3d.snu.ac.kr" passHref scroll={false} target="_blank">
            Young Min Kim
          </Link>
        </BioSection>
        <BioSection>
          <BioYear>2014.03 - 2020.08</BioYear>
          B.S., Seoul National University, ECE
        </BioSection>
        <BioSection>
          <BioYear>2011.03 - 2014.02</BioYear>
          Seoul Science High School
        </BioSection>
      </Section>

      <Section delay={0.2}>
        <SketchHeading>Experience</SketchHeading>
        <BioSection>
          <BioYear>2025.06 - 2025.12</BioYear>
          Research Scientist Intern, {' '}
          <Link as={NextLink} href="https://about.meta.com/realitylabs/" passHref scroll={false} target="_blank">
            Meta Reality Labs
          </Link>
          , hosted by {' '}
          <Link as={NextLink} href="https://thodan.github.io/" passHref scroll={false} target="_blank">
            Tomas Hodan
          </Link>
        </BioSection>
        <BioSection>
          <BioYear>2023.12 - 2024.03</BioYear>
          Research Intern, {' '}
          <Link as={NextLink} href="https://www.navercloudcorp.com/" passHref scroll={false} target="_blank">
            NAVER Cloud (CLOVA)
          </Link>
        </BioSection>
        <BioSection>
          <BioYear>2023.05 - 2023.12</BioYear>
          Visiting Graduate Student, University of California, San Diego, hosted by {' '}
          <Link as={NextLink} href="https://cseweb.ucsd.edu/~haosu/" passHref scroll={false} target="_blank">
            Hao Su
          </Link>
        </BioSection>
        <BioSection>
          <BioYear>2016.09 - 2018.09</BioYear>
          ROK Air Force Operations Command (Mandatory Military Service)
        </BioSection>
        <BioSection>
          <BioYear>Reviewer</BioYear>
          SIGGRAPH, SIGGRAPH Asia, Pacific Graphics, TOG, TVCG, CGF, CVPR, ICCV, ECCV, 3DV, WACV, ACCV, BMVC, NeurIPS
        </BioSection>
      </Section>
      <LogoBanner />

      <Heading
        onClick={() => setShowMap(!showMap)}
        display="flex"
        cursor="pointer"
        variant="hidden-component"
      >
        Traveled countries
        {showMap ? <ChevronUpIcon /> : <ChevronDownIcon />}
      </Heading>
      <Collapse in={showMap} animateOpacity align="center">
        <iframe src="https://visitedplaces.com/embed/?map=world&projection=geoOrthographic&position=3.5_130.1_36.3_-133.3_-35.8&theme=dark-yellow&width=594&height=435&water=1&graticule=1&names=1&duration=2000&placeduration=100&slider=0&autoplay=0&autozoom=none&autostep=0&home=KR&places=~US_CA_GB_FR_NL_CH_CZ_IT_DE_CN_JP_TH_KH_LA_AU_MY_BE_AT" style={{width: "70%", height: "250px"}}></iframe>
      </Collapse>

      <Box align="center" h="2em">
      </Box>



    </Container>
  </Layout>
  );
};

export default Home
export { getServerSideProps } from '../components/chakra'
