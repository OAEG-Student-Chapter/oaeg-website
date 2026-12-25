"use client";
import Image from "next/image";
import { TestimonialCardProps, data } from "./testimonials";
import { krub } from "@/lib/fonts";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// function split a string by '\n' and return an array of strings
function _splitByNewLine(str: string, separator: string = "\n"): string[] {
  let temp: string[] = [];
  temp = str.split(separator);
  // remove empty strings
  temp = temp.filter((item) => item !== "");
  return temp;
}

function splitByNewLine(str: string): React.ReactNode[] {
  return _splitByNewLine(str).map((line, index) => (
    <span key={index}>
      {line}
      {index < _splitByNewLine(str).length - 1 ? (
        <>
          <br />
        </>
      ) : (
        ""
      )}
    </span>
  ));
}

function splitByDoubleNewline(str: string): React.ReactNode[] {
  return _splitByNewLine(str, "\n\n").map((line, index) => (
    <span key={index}>
      {line}
      {index < _splitByNewLine(str).length - 1 ? (
        <>
          <br />
          <br />
        </>
      ) : (
        ""
      )}
    </span>
  ));
}

export const TestimonialCard = (props: TestimonialCardProps) => {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-gray-100 md:mx-4 md:flex-row">
      <div className="group relative flex min-h-[280px] flex-1 flex-col justify-end overflow-hidden sm:min-h-[350px] md:min-h-[400px]">
        <Image
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
          src={props.image}
          alt={props.name}
          fill
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
        <div className="relative z-10 flex flex-col justify-end p-5 transition-transform duration-500 sm:p-6 md:p-8">
          <h3 className="mb-1 text-lg font-bold tracking-tight text-white sm:text-xl">
            {props.name}
          </h3>
          <div className="mb-2 text-xs font-medium text-primary sm:text-sm md:text-theme-yellow">
            {splitByNewLine(props.title)}
          </div>
          {props.position && (
            <p className="w-fit rounded bg-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-300 backdrop-blur-sm sm:text-xs">
              {props.position}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-[1.5] flex-col justify-center bg-primary-dark p-6 sm:p-8 md:p-12">
        <div
          className={`${krub.className} relative flex h-full flex-col justify-center text-center sm:text-left`}
        >
          <span className="absolute -left-2 -top-4 text-4xl text-theme-yellow/30 sm:text-5xl md:-left-6 md:-top-6">
            &quot;
          </span>
          <div className="scrollbar-thin scrollbar-track-transparent scrollbar-thumb-primary relative z-10 max-h-[45vh] overflow-y-auto pr-2 text-justify text-sm italic leading-relaxed text-gray-100 sm:pr-4 sm:text-base md:text-lg md:leading-loose">
            {splitByDoubleNewline(props.quote)}
          </div>
          <span className="absolute -bottom-6 -right-2 text-4xl text-theme-yellow/30 sm:text-5xl md:-bottom-12 md:-right-6">
            &quot;
          </span>
        </div>
      </div>
    </div>
  );
};

export const TestimonialsSection = () => {
  const testimonials: TestimonialCardProps[] = data;

  return (
    <div className="bg-gray-50/30 px-6 py-12 md:px-12 md:py-16">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="mx-auto w-full max-w-6xl"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index} className="pl-2 md:pl-4">
              <TestimonialCard
                title={testimonial.title}
                name={testimonial.name}
                position={testimonial.position}
                quote={testimonial.quote}
                image={testimonial.image}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="pointer-events-none mt-8 flex justify-center gap-6 md:pointer-events-auto md:absolute md:inset-x-0 md:top-1/2 md:mt-0 md:-translate-y-1/2 md:justify-between lg:-inset-x-6">
          <CarouselPrevious className="pointer-events-auto static h-10 w-10 translate-x-0 translate-y-0 border-none bg-theme-yellow hover:bg-theme-yellow/80 sm:h-12 sm:w-12 md:absolute md:left-0 md:-translate-y-1/2" />
          <CarouselNext className="pointer-events-auto static h-10 w-10 translate-x-0 translate-y-0 border-none bg-theme-yellow hover:bg-theme-yellow/80 sm:h-12 sm:w-12 md:absolute md:right-0 md:-translate-y-1/2" />
        </div>
      </Carousel>
    </div>
  );
};
