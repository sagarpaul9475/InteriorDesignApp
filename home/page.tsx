import type { NextPage } from "next"
import Image from "next/image"
import Link from "next/link"

import { SHOTDATA } from "@/utils/dummy"
import { getShot } from "@/lib/actions/shot.actions"

import Hero from "@/components/hero"
import IconList from "@/components/motion/icon-list"
import RectangleCard from "@/components/rectangle-card"

const Home: NextPage = async () => {
  const { shots } = await getShot("", 10)

  return (
    <section className="bg-dark">
      <Hero />

      <IconList />

      {/* SHOTS SECTION */}
      <h1 className="text-gray pt-16 text-center text-4xl font-bold">
        EXPLORE DESIGNS
      </h1>

      <p className="text-gray mt-4 text-center">
        Upload Interior Design Shots Or Get Inspired
        <br />
        By Amazing Designers
      </p>

      <div className="padding py-16 text-2xl sm:text-4xl">
        {SHOTDATA.map((item, i) => (
          <Link
            href={`/designs?type=${item.type}`}
            className="border-gray group flex items-center justify-between border-b py-4"
            key={i}
          >
            <h3 className="text-gray group-hover:text-white sm:text-5xl">
              {item.type}
            </h3>

            <Image
              src={"/arrow.png"}
              alt="arrow icon"
              height={50}
              width={50}
              priority
              className="hidden bg-primary p-2 md:group-hover:block"
            />
          </Link>
        ))}
      </div>

      {/* WEBSITE TEMPLATE IMAGES */}
      <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
        <Image
          src={"/imac.png"}
          alt="music bg"
          height={700}
          width={700}
          className="object-contain"
        />

        <Image
          src={"/phone.png"}
          alt="phone bg"
          height={350}
          width={350}
          className="object-contain"
        />
      </div>

      {/* SHOT LISTS */}
      <h1 className="padding text-gray pt-16 text-center text-4xl font-bold">
        OVER <span className="text-primary">205+</span> Shots
      </h1>

      <div className="padding grid grid-cols-2 gap-4 md:grid-cols-4">
        {shots &&
          shots.map((shot: any, i: number) => (
            <div key={i} className="relative">
              <span className="absolute m-2 rounded-2xl bg-primary px-3 py-1 text-sm text-white">
                {shot.category}
              </span>

              <Link href={`/designs/${shot._id}`}>
                <Image
                  src={shot.images[0].url}
                  height={250}
                  width={250}
                  alt={"shot image"}
                  className="h-40 rounded object-fill hover:cursor-pointer md:h-64 w-full"
                />
              </Link>

              {/* <p>{shot.title}</p> */}
            </div>
          ))}
      </div>

      <p className="border-gray m-auto mt-6 w-3/4 border-b pb-12 text-center">
        <Link
          href={"/designs"}
          className="rounded-md bg-primary px-6 py-3 text-white"
        >
          Check More
        </Link>
      </p>

      {/* TESTIMONIAL SECTION */}
      <div className="my-16 grid grid-cols-5 justify-items-stretch">
        <div className="hidden lg:col-span-2 lg:block">
          <Image
            src={"/saly.png"}
            height={500}
            width={500}
            alt="testimonial image"
          />
        </div>

        <div className="padding col-span-5 mr-4 sm:mr-8 lg:col-span-3">
          <h1 className="text-gray pt-8 text-4xl font-bold">
            WHAT OUR
            <span className="text-primary"> USERS</span>
            <br />
            SAY ABOUT US
          </h1>

          <p className="text-gray my-6">
            Our users are our strength. We do everything possible
            to provide the best inspiration and experience.
          </p>

          <div className="card text-gray my-4 p-4">
            <p>
              Interio Design is a true treasure trove for interior
              inspirations, from sleek modernism to cozy rustic
              styles. Their curated galleries provide endless ideas.
              Whether you are a beginner or a professional designer,
              this platform is perfect for endless creative sparks!
            </p>

            <h6 className="mt-4 font-semibold text-primary">
              Sarah Johnson
            </h6>

            <p>Interior Designer</p>
          </div>
        </div>
      </div>

      <RectangleCard />

      {/* FOOTER */}
      <div className="z-0 flex h-auto flex-col items-center justify-center gap-4 py-10 text-center">
        <Link href="/">
          <Image
            src={"/interio.png"}
            alt="interio logo"
            height={120}
            width={120}
          />
        </Link>

        <p className="px-2 md:px-6 lg:px-10">
          Modern Designs | Minimal Designs | Luxurious Designs |
          Terms & Conditions | Privacy Policy | About Us
        </p>

        <p>
          Handcrafted by Interio © {new Date().getFullYear()}
        </p>

        <p>Made with ❤️</p>
      </div>
    </section>
  )
}

export default Home