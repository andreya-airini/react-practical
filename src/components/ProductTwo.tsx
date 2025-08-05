// src/components/ProductTwo.tsx
interface ProductPropsTwo {
  name: string;
  imgUrl: string;
  price: number;
}

export default function ProductTwo(props: ProductPropsTwo) {
  return (
    <div>
      <h2>{props.name}</h2>
      <img src={props.imgUrl} alt={props.name} width="320" />
      <p>Price: {props.price} credits</p>
    </div>
  );
}
