import Link from "next/link";

export default function AddUserPage() {
    return (
        <div className="p-4">
            <form action={}>
                <div className="mb-2">
                    name: <input name='Username' type='text' className="border border-black px-1" />
                </div>
                <div className="mb-2">
                    Role: <input name='Role' type='text' className="border border-black px-1" />
                </div>
                <div className="mb-2">
                    restaurentID: <input name='RestaurantID' type='number' className="border border-black px-1" />
                </div>
                <button type='submit' className="border border-black bg-gray-100 px-4 py-1 hover:bg-gray-200">
                    submit
                </button>
            </form>
            <div className="mt-4">
                <Link href={'/manager/users'} className="text-blue-600 underline">Back</Link>
            </div>
        </div>
    )
}