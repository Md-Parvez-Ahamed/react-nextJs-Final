export function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/MK3eW3As.jpg"
      alt="Katherine Johnson"
    />
  );
}

const Gallary = () => {
  return (
    <div>
      <h1 className="m-4 text-3xl font-bold">Amazing scientists</h1>
      <section className="flex gap-2 p-3">
        <Profile />
        <Profile />
        <Profile />
      </section>
    </div>
  );
};

export default Gallary;
