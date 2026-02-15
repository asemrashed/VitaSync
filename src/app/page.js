import Image from "next/image";
import { MdPlayCircle, MdVerifiedUser, MdCheckCircle, MdChildCare, MdArrowForward, MdElderly, MdHealing, MdFormatQuote, MdStar } from "react-icons/md";
import hero from "../assets/home/hero.png"

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative px-6 lg:px-20 py-16 lg:py-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-8 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit">
              <span className="size-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-primary text-xs font-bold uppercase tracking-widest">
                Available 24/7 Coast to Coast
              </span>
            </div>
            <h1 className="text-white text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
              Compassionate Care,{" "}
              <span className="text-primary">Right at Your Doorstep.</span>
            </h1>
            <p className="text-slate-400 text-lg lg:text-xl leading-relaxed max-w-xl">
              Experience premium medical home care tailored to your family's
              unique needs. Modern, professional, and delivered with heart.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="h-14 px-8 bg-primary text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-primary/20 transition-all">
                Get Started Today
              </button>
              <button className="h-14 px-8 bg-white/5 border border-white/10 text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                <MdPlayCircle />
                How it Works
              </button>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full"></div>
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/5] lg:aspect-square">
              <Image src={hero} alt="Hero" width={500} height={500} />
              <div className="absolute bottom-6 left-6 right-6 bg-surface-dark/90 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <MdVerifiedUser className="text-primary" />
                  </div>
                  <div>
                    <p className="text-white font-bold">Vetted Professionals</p>
                    <p className="text-slate-400 text-sm">
                      All caregivers are background checked and certified.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Metrics */}
      <section
        className="bg-surface-dark/30 border-y border-white/5 py-12"
        id="metrics"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl lg:text-5xl font-black text-white mb-2">
                10k+
              </p>
              <p className="text-slate-500 font-medium uppercase tracking-wider text-xs">
                Families Served
              </p>
            </div>
            <div className="text-center">
              <p className="text-4xl lg:text-5xl font-black text-primary mb-2">
                500+
              </p>
              <p className="text-slate-500 font-medium uppercase tracking-wider text-xs">
                Expert Caregivers
              </p>
            </div>
            <div className="text-center">
              <p className="text-4xl lg:text-5xl font-black text-white mb-2">
                4.9/5
              </p>
              <p className="text-slate-500 font-medium uppercase tracking-wider text-xs">
                Average Rating
              </p>
            </div>
            <div className="text-center">
              <p className="text-4xl lg:text-5xl font-black text-primary mb-2">
                24/7
              </p>
              <p className="text-slate-500 font-medium uppercase tracking-wider text-xs">
                Medical Support
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Mission Section */}
      <section className="px-6 lg:px-20 py-24 max-w-7xl mx-auto" id="mission">
        <div className="bg-surface-dark rounded-3xl p-8 lg:p-16 border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent"></div>
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">
              Our Mission
            </h2>
            <h3 className="text-white text-3xl lg:text-5xl font-bold leading-tight mb-8">
              Redefining healthcare through professional excellence and{" "}
              <span className="italic font-light">genuine compassion.</span>
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              At Care-io, we believe that the best recovery happens where the
              heart is. Our mission is to provide personalized support that
              ensures every patient feels valued, safe, and expertly cared for
              in the comfort of their own home. We don't just provide medical
              services; we build relationships.
            </p>
            <div className="flex flex-wrap gap-8">
              <div className="flex items-center gap-3">
                <MdCheckCircle className="text-primary" />
                <span className="text-white font-semibold">
                  Personalized Plans
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MdCheckCircle className="text-primary" />
                <span className="text-white font-semibold">
                  Hospital Grade Equipment
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MdCheckCircle className="text-primary" />
                <span className="text-white font-semibold">
                  Family Support Groups
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Service Cards */}
      <section className="px-6 lg:px-20 py-12 max-w-7xl mx-auto" id="services">
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl font-bold mb-4">
            Specialized Care Services
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Tailored medical and support services designed to meet the specific
            needs of your loved ones at every stage of life.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Baby Care */}
          <div className="group bg-surface-dark p-8 rounded-3xl border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-2">
            <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
              <MdChildCare className="text-3xl text-primary group-hover:text-white" />
            </div>
            <h4 className="text-white text-2xl font-bold mb-4">Baby Care</h4>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Expert post-natal support and pediatric home care for your newest
              family members. Sleep training, feeding support, and wellness
              checks.
            </p>
            <a
              className="inline-flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all"
              href="#"
            >
              Learn More{" "}
              <MdArrowForward />
            </a>
          </div>
          {/* Elderly Service */}
          <div className="group bg-surface-dark p-8 rounded-3xl border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-2">
            <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
              <MdElderly className="text-3xl text-primary group-hover:text-white" />
            </div>
            <h4 className="text-white text-2xl font-bold mb-4">
              Elderly Service
            </h4>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Dedicated companionship and specialized geriatric care. We help
              seniors maintain independence while receiving the medical
              attention they need.
            </p>
            <a
              className="inline-flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all"
              href="#"
            >
              Learn More{" "}
              <MdArrowForward />
            </a>
          </div>
          {/* Sick People Service */}
          <div className="group bg-surface-dark p-8 rounded-3xl border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-2">
            <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
              <MdHealing className="text-3xl text-primary group-hover:text-white" />
            </div>
            <h4 className="text-white text-2xl font-bold mb-4">
              Recovery Care
            </h4>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Comprehensive post-operative recovery and chronic illness
              management. Skilled nursing care that bridges the gap between
              hospital and home.
            </p>
            <a
              className="inline-flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all"
              href="#"
            >
              Learn More{" "}
              <MdArrowForward />
            </a>
          </div>
        </div>
      </section>
      {/* Testimonials */}
      <section className="px-6 lg:px-20 py-24 max-w-7xl mx-auto" id="reviews">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-white text-4xl font-bold mb-6">
              What Families Say About Us
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Trust is earned through every visit. See how we've helped hundreds
              of families find peace of mind.
            </p>
            <div className="flex -space-x-4">
              <img
                className="size-12 rounded-full border-4 border-background-dark"
                data-alt="Client testimonial avatar female"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNnkNPGzPaysX_-pAtGHXCiRUufFwtVExRdoyo5taGlZIHpKDm3QdPEqCGxge8IfN6ZMv4Gpuq9-keXVjErv3hR9RMIe8wQ1dknYAANtHKrRC2YBbwlrAaskqrFJhpiCT2afbr73WMZIJJiSkCWupC2KiWqJn6-F8qz1_ovYsYy_X2sirZDTtPvb9NkEgxGGbWZRVW3_VmjnjPVVLgohYirRgUYIx0vS1J8Cv2wnETflRmmDtas8c_6Te-VxmdrkLu_YNNlwNRUQ"
              />
              <img
                className="size-12 rounded-full border-4 border-background-dark"
                data-alt="Client testimonial avatar male"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKBifwoibh9YNH2VT7dLyEL5BB0XarfH7U9dE-oMvgk9v7OFwl_wH_YE9CwaGTnX0YMLPjUowjWFvxBXEpUevlO2aLikViCmhJ5dUGffcsYIiyIclsOuEiCT7vFxB9QWyYRWYqMf3yBpmHLfxB-ffD4CRGiRRADDraWebkwtDSrKd1rDhBJWO0TxfUV9yAqElYFTmc2kDYznALhDK34LYJW-NCJhVuJoEcJVsFY0Yu1PzJUXggR4Vxu_TMSUIL9w3sHiIFiiawUg"
              />
              <img
                className="size-12 rounded-full border-4 border-background-dark"
                data-alt="Client testimonial avatar female 2"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKeCQ0gJMI_HzR_jmCJsJz-BqYgH5cKYPPl8KQwyGI6sEllTvSCnCKcz1Dl22UN9dkTir5VSZfNg2yzazN02Kk0scficolGG5um7t9qHHBooR8TppQvbnz1v6W6kyNzV9Tf1xOzTSIQLiS0e-4cfn3wZUJrlIa9pO2kzV56VVBbanOHVUCwOmDuRe0MJ4hhgkVMEXs22MavQctuy2YAnaScERWrNDXRkXNGXmjFZrBx0uleEO95Hg6JRdFm3vtF7CqauSi6kpfRg"
              />
              <div className="size-12 rounded-full border-4 border-background-dark bg-primary flex items-center justify-center text-white text-xs font-bold">
                +200
              </div>
            </div>
          </div>
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
            <div className="bg-surface-dark p-8 rounded-3xl border border-white/5 italic relative">
              <MdFormatQuote className="text-primary/20 text-6xl absolute top-4 right-4" />
              <div className="flex gap-1 mb-4">
                <MdStar className="text-yellow-500" />
                <MdStar className="text-yellow-500" />
                <MdStar className="text-yellow-500" />
                <MdStar className="text-yellow-500" />
                <MdStar className="text-yellow-500" />
              </div>
              <p className="text-white text-lg leading-relaxed mb-6">
                "Care-io provided my mother with incredible support during her
                recovery. The caregiver was more like a family member than a
                nurse."
              </p>
              <div className="flex items-center gap-3 not-italic">
                <div className="font-bold text-white">Sarah Jenkins</div>
                <div className="text-slate-500 text-sm">
                  • Daughter of patient
                </div>
              </div>
            </div>
            <div className="bg-surface-dark p-8 rounded-3xl border border-white/5 italic relative">
              <MdFormatQuote className="text-primary/20 text-6xl absolute top-4 right-4" />
              <div className="flex gap-1 mb-4">
                <MdStar className="text-yellow-500" />
                <MdStar className="text-yellow-500" />
                <MdStar className="text-yellow-500" />
                <MdStar className="text-yellow-500" />
                <MdStar className="text-yellow-500" />
              </div>
              <p className="text-white text-lg leading-relaxed mb-6">
                "As a new father, I was overwhelmed. The night nurse from
                Care-io was a lifesaver. She taught us so much and gave us our
                sleep back."
              </p>
              <div className="flex items-center gap-3 not-italic">
                <div className="font-bold text-white">David Chen</div>
                <div className="text-slate-500 text-sm">• New Parent</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="px-6 lg:px-20 py-24 max-w-7xl mx-auto">
        <div className="bg-primary rounded-[2.5rem] p-12 lg:p-24 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
          <h2 className="text-4xl lg:text-6xl font-black mb-8 relative z-10">
            Ready to provide the best care?
          </h2>
          <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12 relative z-10 leading-relaxed">
            Join thousands of families who trust Care-io for their home medical
            needs. Speak with a care coordinator today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <button className="bg-white text-primary font-black px-10 py-5 rounded-2xl text-xl hover:bg-slate-100 transition-all shadow-xl shadow-black/10">
              Book a Free Consultation
            </button>
            <button className="bg-primary-dark/20 border-2 border-white/30 text-white font-bold px-10 py-5 rounded-2xl text-xl hover:bg-white/10 transition-all">
              View Pricing Plans
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
