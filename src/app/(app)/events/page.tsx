'use client'

import Image from 'next/image'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { events } from '@/lib/data'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { Event } from '@/lib/types'

export default function EventsPage() {
    // Assuming user's chapter is 'London' for filtering
    const userChapter = 'London'

    const chapterEvents = events.filter(e => e.chapter === userChapter);
    const globalEvents = events.filter(e => e.chapter === 'Global');

    const renderEventCard = (event: Event) => (
        <Card key={event.id} className="flex flex-col overflow-hidden transition-transform hover:scale-[1.02]">
            <div className="relative h-48 w-full">
                <Image
                    src={event.imageUrl}
                    alt={event.title}
                    fill
                    className="object-cover"
                    data-ai-hint={event.imageHint}
                />
                <Badge className="absolute right-2 top-2" variant={event.chapter === 'Global' ? 'default' : 'secondary'}>
                    {event.chapter}
                </Badge>
            </div>
            <CardHeader>
                <CardTitle>{event.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
                 <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>{new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="mr-2 h-4 w-4" />
                    <span>{event.time} ({event.timezone})</span>
                </div>
                 <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="mr-2 h-4 w-4" />
                    <span>{event.location}</span>
                </div>
            </CardContent>
            <CardFooter>
                 <span className="text-sm font-semibold text-accent">RSVP Now</span>
            </CardFooter>
        </Card>
    );

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold tracking-tight">Events</h1>
            <Tabs defaultValue="all" className="w-full">
                <TabsList>
                    <TabsTrigger value="all">All Events</TabsTrigger>
                    <TabsTrigger value="my-chapter">My Chapter</TabsTrigger>
                    <TabsTrigger value="global">Global Events</TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                    {events.map(renderEventCard)}
                </TabsContent>
                <TabsContent value="my-chapter" className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                    {chapterEvents.map(renderEventCard)}
                </TabsContent>
                <TabsContent value="global" className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                    {globalEvents.map(renderEventCard)}
                </TabsContent>
            </Tabs>
        </div>
    )
}
