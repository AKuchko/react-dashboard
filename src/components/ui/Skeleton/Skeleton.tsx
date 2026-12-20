import styles from "./Skeleton.module.css";

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className = "" }: SkeletonProps) {
  const skeletonClassName = className
    ? `${styles.skeleton} ${className}`
    : styles.skeleton;

  return <span className={skeletonClassName} aria-hidden="true" />;
}
