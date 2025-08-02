"use client"

import { Star, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const recentRequests = [
  {
    id: 1,
    title: "Web Designer",
    description:
      "We have a lot of professional expertise in web design and development. We can get your website up and running in no time.",
    time: "1 message",
    status: "active",
  },
]

const matches = [
  {
    id: 1,
    name: "S Bees pvt. ltd",
    time: "4 minutes ago",
    rating: 5,
    reviews: 98,
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    image: "../image/img5.png",
    verified: true,
  },
  {
    id: 2,
    name: "S Bees pvt. ltd",
    time: "4 minutes ago",
    rating: 5,
    reviews: 98,
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    image: "../image/img3.png",
    verified: true,
  },
  {
    id: 3,
    name: "S Bees pvt. ltd",
    time: "4 minutes ago",
    rating: 5,
    reviews: 98,
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    image: "../image/img2.png",
    verified: true,
  },
]

export default function Sidebar() {
  return (
    <div className="space-y-6">
      {/* Recent Requests */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Web Designer</h3>
        <p className="text-sm text-gray-600 mb-3">
          We have a lot of professional expertise in web design and development. We can get your website up and running
          in no time.
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">1 message</span>
          <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
            View
          </Button>
        </div>
        <Button size="sm" className="w-full mt-2 bg-orange-500 hover:bg-orange-600 text-white">
          Request new 5 top matches here
        </Button>
      </div>

      {/* Matches */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-4">Recent Matches</h3>
        <div className="space-y-4">
          {matches.map((match) => (
            <div key={match.id} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0">
              <div className="flex gap-3">
                <Image
                  src={match.image || "/placeholder.svg"}
                  alt={match.name}
                  width={120}
                  height={80}
                  className="rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 mb-1">
                    <h4 className="text-sm font-medium text-gray-900 truncate">{match.name}</h4>
                    {match.verified && <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-gray-500 mb-1">{match.time}</p>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < match.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                    <span className="text-xs text-gray-600 ml-1">{match.reviews}</span>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-3 mb-2">{match.description}</p>
                  <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                    Request reply
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4 text-blue-600 border-blue-600 hover:bg-blue-50 bg-transparent">
          See More Professionals
        </Button>
      </div>

      {/* Dimensions indicator */}
    </div>
  )
}
