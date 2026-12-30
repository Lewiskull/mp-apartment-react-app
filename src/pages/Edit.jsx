import React from "react";
import { useParams } from "react-router";
import { useState } from "react";
import apartments from "../../listening.json";

export default function Edit() {
  const { itemID } = useParams();

  const apartment = apartments.results.find(
    (apartment) => apartment.id === Number(itemID),
  );

  if (!apartment) {
    return <h1>Apartment not found</h1>;
  }
  return <EditForm apartment={apartment} />;
}

function EditForm({ apartment }) {
  const [formData, setFormData] = useState({
    name: apartment.name,
    price: Number(apartment.price.replace("$", "")),
    description: apartment.description,
  });
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Apartment name</label>
      <input
        type="text"
        value={formData.name}
        onChange={(event) =>
          setFormData({ ...formData, name: event.target.value })
        }
      />

      <label>price</label>
      <input
        type="number"
        value={formData.price}
        onChange={(event) =>
          setFormData({ ...formData, price: Number(event.target.value) })
        }
      />

      <label>description</label>
      <textarea
        value={formData.description}
        onChange={(event) =>
          setFormData({ ...formData, description: event.target.value })
        }
      />
    </form>
  );
}
