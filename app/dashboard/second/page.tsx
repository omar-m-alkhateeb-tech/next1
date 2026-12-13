import { instrument_serif } from '@/app/ui/fonts'
import Image from 'next/image'

export default function Page() {
   return (
     <>
          <p
      className={`${instrument_serif.className} p-6 bg-blue-200 rounded-lg`}
    >Omar Alkhatib</p>
          <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
            <Image
              src="/api.jpg"
              width={1000}
              height={760}
              className="hidden md:block"
              alt="Screenshots of the dashboard project showing desktop version"
            />
          </div>
           <p className="hidden md:block">Reading every day is one of the easiest ways to improve your English. Short articles, stories, and news pieces introduce new vocabulary in natural contexts. Over time, regular reading also helps you recognize common sentence patterns and spelling without memorizing long word lists. Even fifteen minutes a day can build stronger reading speed and confidence.</p>
        </>
   )
}
