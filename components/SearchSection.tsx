"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SearchSection() {
  const [searchTerm, setSearchTerm] = useState("Web Designer")

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Web Designer</h1>

      <div className="flex flex-col lg:flex-row gap-4 mb-4">
        <Button variant="default" className="bg-blue-500 hover:bg-blue-600 text-white">
          Post Request
        </Button>
        <Button variant="outline" className="border-gray-300 bg-transparent">
          Explore
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 items-center">
        <div className="flex flex-col sm:flex-row gap-2 flex-1">
          <Select defaultValue="all-results">
            <SelectTrigger className="w-full sm:w-auto">
              <SelectValue placeholder="All results" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-results">All results</SelectItem>
              <SelectItem value="top-rated">Top rated</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all-locations">
            <SelectTrigger className="w-full sm:w-auto">
              <SelectValue placeholder="All locations" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-locations">All locations</SelectItem>
              <SelectItem value="nearby">Nearby</SelectItem>
              <SelectItem value="remote">Remote</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all-response-times">
            <SelectTrigger className="w-full sm:w-auto">
              <SelectValue placeholder="All response times" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-response-times">All response times</SelectItem>
              <SelectItem value="within-hour">Within 1 hour</SelectItem>
              <SelectItem value="within-day">Within 24 hours</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">5 matches</span>
          <Select defaultValue="best-match">
            <SelectTrigger className="w-auto">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="best-match">Sort by best match</SelectItem>
              <SelectItem value="rating">Sort by rating</SelectItem>
              <SelectItem value="price">Sort by price</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Get personalized request matches from your top 5 matches for best local talent</strong>
        </p>
        <Button className="mt-2 bg-blue-600 hover:bg-blue-700 text-white text-sm">
          Request your best matches here
        </Button>
      </div>
    </div>
  )
}
