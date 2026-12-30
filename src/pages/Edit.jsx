import React from "react";
import { useParams } from "react-router";
import apartments from "../../listening.json";

export default function Edit() {
  const { itemID } = useParams();

  const apartment = apartments.results.find(
    (apartment) => apartment.id === Number(itemID),
  );

  if (!apartment) {
    return <h1>Apartment not found</h1>;
  }

  return (
    <div>
      <h1>This is the edit page</h1>.
    </div>
  );
}
