import * as React from "react";
import { motion } from "framer-motion";
import { MapPin, Star } from "lucide-react";
import { cn } from "../../lib/utils";

type PropertyCardProps = Omit<React.ComponentPropsWithoutRef<typeof motion.div>, "children"> & {
  imageUrl: string;
  name: string;
  location: string;
  price: number;
  priceLabel?: string;
  priceSuffix?: string;
  rating?: number;
  reviews?: number;
  imageAlt?: string;
  badge?: React.ReactNode;
  imageAction?: React.ReactNode;
  children?: React.ReactNode;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeInOut" as const,
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
};

const PropertyCard = React.forwardRef<HTMLDivElement, PropertyCardProps>(
  (
    {
      className,
      imageUrl,
      name,
      location,
      price,
      priceLabel,
      priceSuffix = "/night",
      rating,
      reviews,
      imageAlt = "Property Image",
      badge,
      imageAction,
      children,
      ...props
    },
    ref
  ) => (
    <motion.div
      ref={ref}
      className={cn(
        "group w-full overflow-hidden rounded-2xl border border-stone-200/80 bg-white text-[#20221e] shadow-sm transition-shadow duration-300 hover:shadow-lg",
        className
      )}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.02, y: -4 }}
      {...props}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={imageUrl}
          alt={imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur">
            {badge}
          </span>
        )}
        {imageAction && <div className="absolute right-3 top-3">{imageAction}</div>}
      </div>

      <div className="space-y-3 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <motion.h3
            variants={textVariants}
            className="font-medium tracking-tight"
          >
            {name}
          </motion.h3>
          <motion.p
            variants={textVariants}
            className="whitespace-nowrap text-sm font-semibold"
          >
            {priceLabel ?? `$${price.toLocaleString()}`}
            <span className="font-normal text-stone-400"> {priceSuffix}</span>
          </motion.p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
          <motion.div
            variants={textVariants}
            className="flex items-center gap-1"
          >
            <MapPin size={13} />
            <span>{location}</span>
          </motion.div>
          {rating !== undefined && reviews !== undefined && (
            <motion.div
              variants={textVariants}
              className="flex items-center gap-1.5"
            >
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-500" />
              <span className="font-medium text-stone-700">{rating}</span>
              <span>({reviews.toLocaleString()} Reviews)</span>
            </motion.div>
          )}
        </div>
        {children}
      </div>
    </motion.div>
  )
);

PropertyCard.displayName = "PropertyCard";

export { PropertyCard };
