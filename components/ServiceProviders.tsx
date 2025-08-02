"use client"

import { Star, MapPin, Clock, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const providers = [
  {
    id: 1,
    name: "Startind pvt. ltd",
    location: "Kathmandu",
    rating: 5,
    reviews: 125,
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    image: "../image/img1.png",
    verified: true,
    responseTime: "Usually responds within 1 hour",
    badges: ["Top Pro", "Quick Response"],
  },
  {
    id: 2,
    name: "Digital web pvt. ltd",
    location: "Lalitpur",
    rating: 5,
    reviews: 124,
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    image: "../image/img2.png",
    verified: true,
    responseTime: "Usually responds within 2 hours",
    badges: ["Experienced"],
  },
  {
    id: 3,
    name: "Canva pvt. ltd",
    location: "Bhaktapur",
    rating: 5,
    reviews: 120,
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    image: "../image/img3.png",
    verified: true,
    responseTime: "Usually responds within 3 hours",
    badges: ["Creative"],
  },
  {
    id: 4,
    name: "Boom pvt. ltd",
    location: "Kathmandu",
    rating: 5,
    reviews: 121,
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    image: "../image/img4.png",
    verified: true,
    responseTime: "Usually responds within 1 hour",
    badges: ["Fast Response"],
  },
  {
    id: 5,
    name: "ABC pvt. ltd",
    location: "Pokhara",
    rating: 5,
    reviews: 126,
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    image: "../image/img5.png",
    verified: true,
    responseTime: "Usually responds within 4 hours",
    badges: ["Professional"],
  },
]

export default function ServiceProviders() {
  return (
    <div className="space-y-4">
      {providers.map((provider) => (
        <div key={provider.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-shrink-0">
              <Image
                src={provider.image || "/placeholder.svg"}
                alt={provider.name}
                width={180}
                height={150}
                className="rounded-lg object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    {provider.name}
                    {provider.verified && <CheckCircle className="w-4 h-4 text-green-500" />}
                  </h3>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {provider.location}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < provider.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                  <span className="text-sm font-medium text-gray-900 ml-1">{provider.reviews}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {provider.badges.map((badge, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {badge}
                  </Badge>
                ))}
              </div>

              <p className="text-sm text-gray-600 mb-3 line-clamp-3">{provider.description}</p>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  {provider.responseTime}
                </div>

                <Button className="bg-blue-500 hover:bg-blue-600 text-white">Request reply</Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="text-center py-6">
        <Button variant="outline" className="bg-blue-500 text-white hover:bg-blue-600">
          SEE MORE PROFESSIONALS
        </Button>
      </div>
    </div>
  )
}
