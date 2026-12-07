import Image from "next/image"

const stickers = [
  {
    src: "/home/sticker-smile.svg",
    width: 35.0458,
    height: 35.0458,
    left: 91.6536,
    top: 218.6536,
    rotate: -15.56,
  },
  {
    src: "/home/sticker-moon-stars.svg",
    width: 41,
    height: 41,
    left: 225,
    top: 52.999,
    rotate: 19.88,
  },
  {
    src: "/home/sticker-heart.svg",
    width: 51,
    height: 51,
    left: 158.54,
    top: 213.5405,
    rotate: -8.64,
  },
  {
    src: "/home/sticker-dog.svg",
    width: 39.4086,
    height: 37.1126,
    left: 67.1043,
    top: 65.1891,
    rotate: -18.83,
  },
  {
    src: "/home/sticker-flower.svg",
    width: 39.4151,
    height: 39.3847,
    left: 146.7324,
    top: 36.7339,
    rotate: 0,
  },
  {
    src: "/home/sticker-pen.svg",
    width: 20.5207,
    height: 20.1582,
    left: 233.6453,
    top: 217.1992,
    rotate: 0,
  },
] as const;

/*
  위치는 표지 가로 342, 세로 390 기준의 비율입니다.
  표지 영역이 넓어져도 스티커는 같은 비율 자리에 남고, 크기와 회전은 그대로입니다.
*/
export function JournalCover() {
  return (
    <div className="relative aspect-[342/390] w-full">
      <p
        className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-logo text-[40px] font-bold leading-[normal] text-foreground"
        style={{ top: "calc(97 / 390 * 100%)" }}
      >
        {"민서's"}
      </p>
      <p
        className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-center font-logo text-[48px] font-bold leading-[normal] text-foreground"
        style={{ top: "calc(153 / 390 * 100%)" }}
      >
        Lesson Note
      </p>
      <p
        className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[14px] leading-[normal] text-muted-foreground"
        style={{ top: "calc(285 / 390 * 100%)" }}
      >
        오늘의 배움이 내일의 나를 만든다.
      </p>
      {stickers.map((sticker) => (
        <Image
          key={sticker.src}
          className="absolute block max-w-none"
          src={sticker.src}
          alt=""
          width={sticker.width}
          height={sticker.height}
          style={{
            width: sticker.width,
            height: sticker.height,
            left: `calc(${sticker.left} / 342 * 100%)`,
            top: `calc(${sticker.top} / 390 * 100%)`,
            transform:
              sticker.rotate === 0 ? undefined : `rotate(${sticker.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}
