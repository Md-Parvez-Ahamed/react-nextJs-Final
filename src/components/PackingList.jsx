// function Item({ isPacked, name }) {
//   return <li>{isPacked ? name + "✔" : name}</li>;
// }
// function Item({ isPacked, name }) {
//   return <li>{isPacked ? name + "✔" : ""}</li>;
// }
function Item({ isPacked, name }) {
  return (
    <li>
      {/* {isPacked ? name + "✔" : ""} */}
      {name} {isPacked && "✔"}
    </li>
  );
}

const PackingList = () => {
  return (
    <section>
      <h1>Sally Riders Packing List</h1>
      <ul>
        <Item isPacked={true} name="Space suit" />
        <Item isPacked={true} name="Helmet with a golden leaf" />
        <Item isPacked={false} name="Photo of Tam" />
      </ul>
    </section>
  );
};

export default PackingList;
