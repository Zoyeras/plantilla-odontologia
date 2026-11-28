import { Star } from 'lucide-react';

interface StarsProps {
  rating: number;
  size?: number;
  className?: string;
}

export function Stars({ rating, size = 14, className = '' }: StarsProps) {
  return (
    <div
      role="img"
      aria-label={`${rating} de 5 estrellas`}
      className={`flex items-center gap-1 ${className}`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          size={size}
          strokeWidth={1.5}
          className={
            index < Math.round(rating)
              ? 'fill-star text-star'
              : 'fill-line text-line'
          }
        />
      ))}
    </div>
  );
}
