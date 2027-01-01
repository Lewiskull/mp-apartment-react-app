import { useState } from "react";

const emptyItem = {
  name: "",
  description: "",
  picture_url: "",
  price: "",
};

function ItemForm({ initialValues = emptyItem, onSubmit, submitLabel = "Save" }) {
  const [formData, setFormData] = useState({ ...emptyItem, ...initialValues });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
      <label className="flex flex-col">
        Name
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border rounded p-2"
        />
      </label>

      <label className="flex flex-col">
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border rounded p-2"
        />
      </label>

      <label className="flex flex-col">
        Picture URL
        <input
          type="url"
          name="picture_url"
          value={formData.picture_url}
          onChange={handleChange}
          className="border rounded p-2"
        />
      </label>

      <label className="flex flex-col">
        Price
        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="$31.00"
          required
          className="border rounded p-2"
        />
      </label>

      <button type="submit" className="border rounded p-2 font-bold">
        {submitLabel}
      </button>
    </form>
  );
}

export default ItemForm;
