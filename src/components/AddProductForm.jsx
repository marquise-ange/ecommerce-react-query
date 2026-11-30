
import { useState } from 'react'
import { useCreateProduct } from '../hooks/useProductMutations'

function AddProductForm() {
    const [title, setTitle] = useState('')
    const [price, setPrice] = useState('')
    const [description, setDescription] = useState('')

    const createMutation = useCreateProduct()

    function handleSubmit(e) {
        e.preventDefault()

        if (!title.trim() || price === '' || Number(price) < 0) {
            return
        }

        createMutation.mutate(
            {
                title: title.trim(),
                price: Number(price),
                description: description.trim(),
                category: 'beauty',
            },
            {
                onSuccess: () => {
                    setTitle('')
                    setPrice('')
                    setDescription('')
                },
            }
        )
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
            <h2 className="mb-4 text-xl font-bold text-gray-900">
                Add a New Product
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Product name"
                    required
                    className="rounded-lg border border-gray-300 px-4 py-3"
                />

                <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Product price"
                    required
                    className="rounded-lg border border-gray-300 px-4 py-3"
                />

                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Product description"
                    className="rounded-lg border border-gray-300 px-4 py-3 sm:col-span-2"
                />
            </div>

            <button
                type="submit"
                disabled={createMutation.isPending}
                className="mt-4 rounded-lg bg-green-700 px-6 py-3 font-medium text-white hover:bg-green-800 disabled:opacity-50"
            >
                {createMutation.isPending ? 'Adding...' : 'Add Product'}
            </button>

            {createMutation.isSuccess && (
                <p className="mt-3 text-sm text-green-700">
                    Product added successfully!
                </p>
            )}

            {createMutation.isError && (
                <p className="mt-3 text-sm text-red-600">
                    {createMutation.error.message}
                </p>
            )}
        </form>
    )
}

export default AddProductForm
