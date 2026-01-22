import { GetByID } from "@/services/user"
import User from "@/types/user"
import Link from "next/link"

export default async function GetUserByID({ params }: { params: Promise<{ userID: number }> }) {
    const {userID} = await params
    const data : User = await GetByID(userID)

    return(
        <div className="p-8">
            <div className="max-w-md border border-zinc-300 p-6">
                <h2 className="mb-4 text-xl font-bold border-b border-zinc-300 pb-2">
                    Student Details
                </h2>
                
                <div className="space-y-3">
                    <p><strong>ID:</strong> {data.UserID}</p>
                    <p><strong>Name:</strong> {data.UserName}</p>
                    <p><strong>Enrollment:</strong> {data.UserRole}</p>
                    <p><strong>Email:</strong> {data.RestaurantID}</p>
                </div>

                <div className="mt-6">
                    <Link 
                        href={'/manager/users'} 
                        className="inline-block border border-black px-4 py-1 hover:bg-zinc-100"
                    >
                        ← Back to List
                    </Link>
                </div>
            </div>
        </div>
    )
}