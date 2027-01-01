import React from "react";
import { useParams } from "react-router";
import apartments from "../../listening.json";
import ItemForm from "../components/ItemForm";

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
  function handleSubmit(formData) {
    console.log(formData); // For testing 
    // Call Diego's update handler

    // Navigate back after successfully saving
    navigate(-1);
  }

  return (
    <ItemForm
      initialValues={apartment}
      onSubmit={handleSubmit}
      submitLabel="Update apartment"
    />
  );
}
