import React from "react";
import stats from "../assets/stats.webp";
import { IoIosArrowRoundForward } from "react-icons/io";

const ShceduleSection = () => {
    return (
        <section className='max-w-7xl mx-auto px-4 py-16 md:py-24'>
            <div className='flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24'>
                {/* Left side */}
                <div className='md:w-1/2 w-full'>
                    <img
                        src={stats}
                        alt='shcedule stats'
                        className='w-full h-auto'
                    />
                </div>

                {/* Right side */}
                <div className='md:w-1/2 w-full'>
                    <p className='text-orange-500 font-semibold'>SCHEDULE</p>
                    <h2 className='text-3xl md:text-4xl font-bold text-neutral-900 mt-4 mb-6 md:w-3/5'>
                        Streamline Your Business <br />
                        With Smart Scheduling Solutions
                    </h2>
                    <p className='text-gray-600 mb-8'>
                        Take control of your time and bust productivity with our
                        intelegent scheduling system. Automate appointments,
                        manage team aviability, and deliver exceptional customer
                        experiences through seamless calendar managment.
                    </p>

                    <a
                        href='#'
                        className='text-blue-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all'>
                        Explore scheduling features
                        <IoIosArrowRoundForward className='size-8' />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ShceduleSection;
