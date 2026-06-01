import RichText from './RichText'

// One instructional step: the text, then the screenshot it illustrates,
// stacked in a single calm column. The image sits directly below its step.
export default function Step({
  text,
  img,
  alt,
}: {
  text: string
  img?: string
  alt?: string
}) {
  return (
    <section className="my-9 sm:my-10">
      <p className="text-[1.0625rem] leading-relaxed text-ink">
        <RichText text={text} />
      </p>
      {img && (
        <img
          src={img}
          alt={alt ?? ''}
          loading="lazy"
          className="mt-5 w-full max-w-[300px] rounded-2xl border border-line shadow-sm"
        />
      )}
    </section>
  )
}
