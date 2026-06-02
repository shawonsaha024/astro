import 'next/image';

declare module 'next/image' {
  interface StaticImageData {
    src: string;
    height: number;
    width: number;
    blurDataURL?: string;
  }
  
  interface ImageProps {
    src: string | StaticImageData;
    alt: string;
    width?: number | string;
    height?: number | string;
    fill?: boolean;
    sizes?: string;
    className?: string;
    priority?: boolean;
    loading?: 'eager' | 'lazy';
    quality?: number | string;
    placeholder?: 'blur' | 'empty' | `data:image/${string}`;
    blurDataURL?: string;
    unoptimized?: boolean;
    onLoadingComplete?: (img: HTMLImageElement) => void;
    onError?: (event: React.SyntheticEvent<HTMLImageElement, Event>) => void;
    style?: React.CSSProperties;
  }
}
