'use client'

import { useState } from 'react'
import { getPersonalizedRecommendations, PersonalizedRecommendationsOutput } from '@/ai/flows/personalized-recommendations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Loader2, Wand2 } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const mockData = {
  memberProfile: "Business: SaaS, Expertise: #Marketing, #ProductManagement, Needs: Mentorship in scaling, Offers: Pro-bono marketing advice",
  chapterResources: "Local Vendor List, UK Business Registration Guide",
  chapterEvents: "Annual Networking Gala, AI in Business Workshop",
  mentorshipOpportunities: "Peer-to-peer mentorship program, mentorship from industry leaders"
}

export function Recommendations() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<PersonalizedRecommendationsOutput | null>(null)
  const [profile, setProfile] = useState(mockData.memberProfile)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setResult(null)
    try {
      const recommendations = await getPersonalizedRecommendations({
        memberProfile: profile,
        chapterResources: mockData.chapterResources,
        chapterEvents: mockData.chapterEvents,
        mentorshipOpportunities: mockData.mentorshipOpportunities,
      })
      setResult(recommendations)
    } catch (error) {
      console.error(error)
      // You can add toast notifications for errors here
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personalized Recommendations</CardTitle>
        <CardDescription>Let our AI assistant help you find relevant resources, events, and mentorship opportunities.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="profile">Your Profile Summary</Label>
            <Textarea
              id="profile"
              value={profile}
              onChange={(e) => setProfile(e.target.value)}
              placeholder="e.g., Business: SaaS, Expertise: #Marketing, Needs: Seed funding..."
              rows={3}
            />
            <p className="text-sm text-muted-foreground">
              Modify your profile summary to get different recommendations.
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate Recommendations
          </Button>
        </CardFooter>
      </form>
      {result && (
        <CardContent>
          <Accordion type="single" collapsible defaultValue="resources" className="w-full">
            <AccordionItem value="resources">
              <AccordionTrigger>Recommended Resources</AccordionTrigger>
              <AccordionContent>
                <p className="whitespace-pre-wrap">{result.recommendedResources}</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="events">
              <AccordionTrigger>Recommended Events</AccordionTrigger>
              <AccordionContent>
                <p className="whitespace-pre-wrap">{result.recommendedEvents}</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="mentorship">
              <AccordionTrigger>Recommended Mentorship</AccordionTrigger>
              <AccordionContent>
                <p className="whitespace-pre-wrap">{result.recommendedMentorshipOpportunities}</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      )}
    </Card>
  )
}
