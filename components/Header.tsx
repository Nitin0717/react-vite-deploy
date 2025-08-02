"use client"
import Link from "next/link"
import { ChevronDown, Calendar, MessageSquare, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <span className="text-xl font-semibold text-blue-600">Localists</span>
            <span className="text-sm text-black-500">Find local services</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/requests" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600">
              <MessageSquare className="w-4 h-4" />
              <span>My requests</span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600">
                  <Calendar className="w-4 h-4" />
                  <span>Calendar</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>View Calendar</DropdownMenuItem>
                <DropdownMenuItem>Schedule Meeting</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="flex items-center space-x-4">
              <Link href="/localists" className="text-blue-600 hover:text-blue-700">
                Localists
              </Link>
              <span className="text-gray-400">|</span>
              <Link href="/services" className="text-gray-700 hover:text-blue-600">
                Get Services
              </Link>
              <span className="text-gray-400">|</span>
              <Link href="/login" className="text-blue-600 hover:text-blue-700">
                Login
              </Link>
            </div>
          </nav>

          {/* Mobile menu button */}
          <Button variant="ghost" className="md:hidden">
            <User className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
