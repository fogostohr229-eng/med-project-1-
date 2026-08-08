/**
 * Renders one JSON-LD block.
 *
 * `<script type="application/ld+json">` is not executable JavaScript — a browser
 * treats it as inert data — which is why dangerouslySetInnerHTML is the correct
 * tool here rather than a warning sign.
 *
 * The `<` escape matters: a literal `</script>` inside a JSON string would end
 * the tag early and the rest would be parsed as HTML. The only character that can
 * start that sequence is `<`, so escaping it closes the hole. Everything else
 * JSON.stringify has already made safe.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
