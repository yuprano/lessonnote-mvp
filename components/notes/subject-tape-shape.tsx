const SUBJECT_TAPE_PATH =
  "M2.86364 4.76364L59.5636 3.04545L57.2727 7.62727L60.7091 11.6364L57.8455 15.6455L60.1364 22.5182L2.86364 24.2364L5.15455 19.6545L1.71818 15.0727L4.58182 10.4909L2.86364 4.76364Z"

type SubjectTapeShapeProps = {
  fill: string
  className?: string
}

export function SubjectTapeShape({ fill, className }: SubjectTapeShapeProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 63 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      preserveAspectRatio="none"
    >
      <path d={SUBJECT_TAPE_PATH} fill={fill} />
    </svg>
  )
}