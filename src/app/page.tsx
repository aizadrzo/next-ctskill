import Image from "next/image";
import {
  HeroSection,
  ServicesCard,
  MiniServiceCard,
  CoreValues,
} from "@/components/marketing";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Play } from "lucide-react";
import { ContactForm, UploadCV, UploadVacancy } from "@/components/forms";
import { introServices, coreValues, featuresServices, awards } from "./data";
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "@/components/kibo-ui/marquee";

export default function Home() {
  return (
    <div className="min-h-dvh">
      {/* Hero Section */}
      <HeroSection />
      {/* Homepage Intro Section */}
      <section className="relative bg-neutral-white-100 py-16 sm:py-20 lg:py-[80px]">
        {/* Triangle Edge Decoration - Bottom */}
        <div className="absolute bottom-0 left-0 w-full h-[120px] z-10">
          <Image
            src="/decorations/separation-triangle.svg"
            alt="Triangle Edge"
            fill
            className="object-cover scale-x-[-1] scale-y-[-1]"
          />
        </div>

        {/* Group 1 Background */}
        <div className="absolute top-[-43px] right-[100px] w-[676px] h-[670px] hidden z-0 lg:block">
          <Image
            src="/images/group-1.png"
            alt="Background Pattern"
            fill
            className="object-contain z-0"
          />
        </div>

        <div className="container mx-auto px-6 sm:px-10 lg:px-[100px]">
          {/* Main Content Container */}
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 sm:gap-16 lg:gap-20 mb-16 sm:mb-20 lg:mb-24 relative z-10">
            {/* Left Content - Text */}
            <div className="w-full lg:w-[608px] space-y-6 lg:space-y-[26px]">
              <h3 className="text-2xl sm:text-3xl font-semibold text-neutral-black-100">
                Empowering <span className="text-primary-100">People</span>.
                <br />
                Supporting <span className="text-primary-100">Progress</span>.
              </h3>
              <p className="text-(length:--font-size-b3) text-neutral-black-100">
                We deliver high-quality, flexible solutions designed to meet the
                demands of today's fast-changing world of work:
              </p>
            </div>

            {/* Right Content - Video */}
            <div className="w-full lg:w-[552px] h-[330px] rounded-lg overflow-hidden relative">
              <Image
                src="/images/video-placeholder.png"
                alt="Video Placeholder"
                fill
                className="object-cover"
              />
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[74px] h-[74px] bg-neutral-white-100 rounded-full flex items-center justify-center shadow-lg">
                  <Play className="w-8 h-8 text-primary-100 ml-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Services Cards - Positioned at Bottom Right */}
          <div className="flex flex-col gap-5 lg:flex-row lg:gap-10 lg:justify-end relative z-10">
            {introServices.map((service) => (
              <ServicesCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                color={service.color}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why CT Skills and Core Values Section */}
      <section className="relative bg-primary-10 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-6 sm:px-10 lg:px-[100px] z-10">
          {/* Main Container */}
          <div className="relative flex flex-col lg:flex-row justify-between gap-12 lg:gap-[184px]">
            {/* Dots Background Pattern */}
            <div className="absolute top-[-80px] left-[-60px] w-[500px] h-[320px] z-0">
              <Image
                src="/decorations/dots.svg"
                alt="Dots Pattern"
                fill
                className="object-contain"
              />
            </div>
            {/* Left Side - Why CT Skills Card */}
            <div className="relative z-10 w-full lg:w-[400px] h-fit bg-neutral-white-100 border border-neutral-black-30 rounded-lg flex-shrink-0">
              <div className="p-8 space-y-8">
                <div className="space-y-4">
                  <h4 className="text-2xl font-semibold text-neutral-black-100">
                    Why <span className="text-primary-100">CT Skills</span>?
                  </h4>
                  <div className="space-y-4">
                    <p className="text-base text-neutral-black-100">
                      Because we put people and progress first - we're your
                      dedicated partner in growth.
                    </p>
                    <p className="text-base text-neutral-black-100">
                      Our experienced team is passionate about delivering
                      training and recruitment with impact — built around our
                      core values.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Core Values List */}
            <div className="flex-1 space-y-12 sm:space-y-6">
              {coreValues.map((value) => (
                <CoreValues
                  className="sm:h-12"
                  key={value.title}
                  icon={value.icon}
                  title={value.title}
                  description={value.description}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Separation Line */}
      <div className="container mx-auto px-6 sm:px-10 lg:px-[100px]">
        <div className="w-full h-px bg-primary-60"></div>
      </div>

      {/* Awards Carousel Section */}
      <section className="bg-primary-10 pt-16 sm:pt-20 lg:pt-[100px]">
        <div className="container mx-auto px-6 sm:px-10">
          <div className="flex flex-col items-center gap-10 sm:gap-12">
            <h6 className="text-sm font-semibold text-primary-60 uppercase tracking-wider">
              ACCREDITATIONS & AWARDS
            </h6>

            {/* Awards Carousel */}
            <div className="w-full h-10">
              <Marquee>
                <MarqueeFade side="left" />
                <MarqueeFade side="right" />
                <MarqueeContent>
                  {awards.map((award) => (
                    <MarqueeItem key={award.id} className="mx-20 h-10 w-auto">
                      <Image
                        src={award.logo}
                        alt={award.alt}
                        width={120}
                        height={40}
                        className="object-contain"
                      />
                    </MarqueeItem>
                  ))}
                </MarqueeContent>
              </Marquee>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative bg-primary-10 py-16 sm:py-20 lg:pt-[100px] lg:pb-[80px]">
        {/* Triangle Edge Decoration - Bottom */}
        <div className="absolute bottom-0 left-0 w-full h-[120px] z-1 bg-white">
          <Image
            src="/decorations/separation-triangle.svg"
            alt="Triangle Edge"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-6 sm:px-10 lg:px-[100px]">
          <div className="flex flex-col items-center gap-12 sm:gap-14">
            {/* Header */}
            <div className="flex flex-col items-center gap-4">
              <h6 className="text-sm font-semibold text-primary-60 uppercase tracking-wider">
                TESTIMONIALS
              </h6>
              <h6 className="text-lg font-semibold text-primary-100 text-center">
                Listen to what people have to say about their experience with
                us!
              </h6>
            </div>

            {/* Testimonials Carousel Placeholder */}
            <div className="w-full max-w-[545px] h-[545px] bg-neutral-white-100 border border-primary-100 rounded-lg flex items-center justify-center z-20">
              <div className="text-center space-y-4">
                <p className="text-base text-neutral-black-100">
                  Testimonials Carousel
                </p>
                <p className="text-sm text-neutral-black-50">
                  Samantha Lin - Customer Service
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Can We Help You Today Section */}
      <section className="relative bg-neutral-white-100 py-16 sm:py-20 lg:pt-[144px] lg:pb-[40px]">
        <div className="container mx-auto px-6 sm:px-10 lg:px-[100px]">
          {/* Main Content Container */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 sm:gap-10 lg:gap-12">
            {/* Left Content - Text */}
            <div className="w-full lg:w-[502px] space-y-4 sm:space-y-6">
              <h4 className="text-xl sm:text-2xl font-semibold text-neutral-black-100">
                How can we <span className="text-primary-100">help you</span>{" "}
                today?
              </h4>
              <div className="space-y-4 sm:space-y-6">
                <p className="text-base text-neutral-black-100">
                  Learning doesn't stop with school — and neither does
                  opportunity. At CT Skills, we make development possible at
                  every age and every stage.
                </p>
                <p className="text-base text-neutral-black-100">
                  Whether you're preparing for your first job, changing
                  direction, upskilling your team or hiring new talent — we're
                  here to support you.
                </p>
              </div>
            </div>

            {/* Right Content - Mini Service Cards */}
            <div className="w-full lg:w-[633px] lg:h-[169px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:h-full">
                {/* Top Row */}
                {featuresServices.map((service) => (
                  <MiniServiceCard
                    key={service.title}
                    icon={service.icon}
                    title={service.title}
                    iconColor={service.iconColor}
                    titleColor="black"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Triple CTA Form Section */}
      <section className="relative py-16 sm:py-20 lg:pt-[80px] lg:pb-[100px]">
        <div className="container mx-auto px-6 sm:px-10 lg:px-[100px]">
          <div className="flex flex-col items-center justify-center gap-10 sm:gap-12 relative z-10">
            {/* CTA Tabs */}
            <Tabs defaultValue="get-in-touch" className="w-full max-w-[773px]">
              <TabsList className="w-full flex-col sm:flex-row gap-1 sm:gap-0">
                <TabsTrigger
                  value="get-in-touch"
                  className="w-full sm:flex-1 text-center"
                >
                  Get in touch
                </TabsTrigger>
                <TabsTrigger
                  value="upload-cv"
                  className="w-full sm:flex-1 text-center"
                >
                  Upload your CV
                </TabsTrigger>
                <TabsTrigger
                  value="submit-vacancy"
                  className="w-full sm:flex-1 text-center"
                >
                  Submit a vacancy
                </TabsTrigger>
              </TabsList>

              <TabsContent value="get-in-touch" className="mt-8">
                {/* Get in touch form content */}
                <ContactForm />
              </TabsContent>

              <TabsContent value="upload-cv" className="mt-8">
                {/* Upload CV form content */}
                <UploadCV />
              </TabsContent>

              <TabsContent value="submit-vacancy" className="mt-8">
                {/* Submit vacancy form content */}
                <UploadVacancy />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>
    </div>
  );
}
