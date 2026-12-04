// <T t={{ en, id }} /> atau <T en=".." id=".." />
export default function T({ t, en, id }) {
  const text = t ?? { en, id };
  return (
    <>
      <span lang="en">{text.en}</span>
      <span lang="id">{text.id}</span>
    </>
  );
}
