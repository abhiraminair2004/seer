"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Heart, Users, Leaf, GraduationCap, CheckCircle, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

const donationAmounts = [
  { amount: 500, impact: "Provides school supplies for 1 child" },
  { amount: 1000, impact: "Plants 20 trees in rural communities" },
  { amount: 2500, impact: "Funds environmental education for 10 students" },
  { amount: 5000, impact: "Supports a family for sustainable farming" },
]

const causes = [
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
    description: "Support quality education for underprivileged children",
  },
  {
    id: "environment",
    label: "Environment",
    icon: Leaf,
    description: "Environmental conservation and sustainability projects",
  },
  {
    id: "community",
    label: "Community Development",
    icon: Users,
    description: "Empower communities through skill development",
  },
  { id: "general", label: "General Fund", icon: Heart, description: "Support all our initiatives where needed most" },
]

export function DonationForm() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState("")
  const [selectedCause, setSelectedCause] = useState("general")
  const [donorInfo, setDonorInfo] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleDonate = async () => {
    setError("")
    setSuccess("")
    setIsLoading(true)

    const amount = selectedAmount || Number.parseInt(customAmount)
    if (!amount || amount < 100) {
      setError("Please select or enter a donation amount of at least ₹100")
      setIsLoading(false)
      return
    }

    if (!donorInfo.name || !donorInfo.email) {
      setError("Please fill in your name and email address")
      setIsLoading(false)
      return
    }

    try {
      const options = {
        key: "rzp_test_1234567890", // Replace with your Razorpay key
        amount: amount * 100, // Amount in paise
        currency: "INR",
        name: "SEER Bharat",
        description: `Donation for ${causes.find((c) => c.id === selectedCause)?.label}`,
        image: "/seer-bharat-logo.png",
        handler: (response: any) => {
          setSuccess(`Payment successful! Payment ID: ${response.razorpay_payment_id}`)
          setIsLoading(false)
          console.log("[v0] Payment response:", response)

          setTimeout(() => {
            setSelectedAmount(null)
            setCustomAmount("")
            setSelectedCause("general")
            setDonorInfo({ name: "", email: "", phone: "", message: "" })
            setSuccess("")
          }, 5000)
        },
        modal: {
          ondismiss: () => {
            setIsLoading(false)
            setError("Payment was cancelled")
          },
        },
        prefill: {
          name: donorInfo.name,
          email: donorInfo.email,
          contact: donorInfo.phone,
        },
        notes: {
          cause: selectedCause,
          message: donorInfo.message,
        },
        theme: {
          color: "#16a34a",
        },
      }

      // Load Razorpay script and open checkout
      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      script.onload = () => {
        const rzp = new (window as any).Razorpay(options)
        rzp.open()
      }
      script.onerror = () => {
        setError("Failed to load payment gateway. Please try again.")
        setIsLoading(false)
      }
      document.body.appendChild(script)
    } catch (err) {
      setError("An error occurred. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <section id="donate" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Support Our Mission</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your contribution helps us create lasting change in communities across India. Every donation makes a
            meaningful impact.
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Make a Donation</CardTitle>
            <CardDescription className="text-center">Choose your donation amount and cause to support</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {success && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            )}

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Cause Selection */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Choose a Cause</Label>
              <RadioGroup
                value={selectedCause}
                onValueChange={setSelectedCause}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {causes.map((cause) => (
                  <div
                    key={cause.id}
                    className={`flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 transition-all cursor-pointer ${
                      selectedCause === cause.id ? "border-primary bg-primary/5 ring-2 ring-primary/20" : ""
                    }`}
                    onClick={() => setSelectedCause(cause.id)}
                  >
                    <RadioGroupItem value={cause.id} id={cause.id} />
                    <div className="flex items-start gap-3 flex-1">
                      <cause.icon className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <Label htmlFor={cause.id} className="font-medium cursor-pointer">
                          {cause.label}
                        </Label>
                        <p className="text-sm text-muted-foreground mt-1">{cause.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Amount Selection */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Donation Amount</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {donationAmounts.map((option) => (
                  <button
                    key={option.amount}
                    onClick={() => {
                      setSelectedAmount(option.amount)
                      setCustomAmount("")
                    }}
                    className={`p-4 border rounded-lg text-left transition-all hover:scale-105 ${
                      selectedAmount === option.amount
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-md"
                        : "border-border hover:border-primary/50 hover:shadow-md"
                    }`}
                  >
                    <div className="font-semibold text-lg">₹{option.amount.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground mt-1">{option.impact}</div>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Label htmlFor="custom-amount" className="text-sm">
                  Custom Amount:
                </Label>
                <Input
                  id="custom-amount"
                  type="number"
                  placeholder="Enter amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value)
                    setSelectedAmount(null)
                  }}
                  className="max-w-xs"
                  min="100"
                />
              </div>
            </div>

            {/* Donor Information */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">Donor Information</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={donorInfo.name}
                    onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={donorInfo.email}
                    onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={donorInfo.phone}
                  onChange={(e) => setDonorInfo({ ...donorInfo, phone: e.target.value })}
                  placeholder="Enter your phone number"
                />
              </div>
              <div>
                <Label htmlFor="message">Message (Optional)</Label>
                <Textarea
                  id="message"
                  value={donorInfo.message}
                  onChange={(e) => setDonorInfo({ ...donorInfo, message: e.target.value })}
                  placeholder="Share why you're supporting our cause..."
                  rows={3}
                />
              </div>
            </div>

            <Button
              onClick={handleDonate}
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-lg py-6 disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Donate with Razorpay"}
            </Button>

            <p className="text-sm text-muted-foreground text-center">
              Your donation is secure and processed through Razorpay. You will receive a receipt via email after
              successful payment.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
