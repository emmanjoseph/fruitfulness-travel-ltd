import React from "react";
import ScrollExpand from "@/components/ScrollExpand";
import LineTextReveal from "@/components/line-text-reveal";
import { listTours } from "@/lib/tours";
import TourRoulette from "@/components/ui/tour-roulette";

const Cta = async () => {
    const tours = (await listTours()).map(({ slug, name, price, duration }) => ({
        slug,
        name,
        price,
        duration,
    }));

    return (
        <div>
            <ScrollExpand
                src="https://images.unsplash.com/photo-1753694102668-846f25dfbb4a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Product hero"
                title="Ready to explore"
                scrollHint="Scroll inside the frame"
                useWindowScroll
                className="relative"
            >
                <div className="absolute flex h-full w-full justify-center items-center bg-linear-to-t from-black text-white flex-col space-y-9">

                        <LineTextReveal
                            className="max-w-md text-xl font-bold leading-snug"
                            text="Not sure where to go? Let the continent decide."
                        />

                        {tours.length > 1 && <TourRoulette tours={tours} />}

                </div>
            </ScrollExpand>
        </div>
    );
};

export default Cta;