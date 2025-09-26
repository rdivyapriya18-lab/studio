'use client'
import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { members } from '@/lib/data'
import { Badge } from '@/components/ui/badge'
import { Search } from 'lucide-react'

export default function MembersPage() {
    const [searchTerm, setSearchTerm] = useState('')
    const [chapterFilter, setChapterFilter] = useState('all')
    const [industryFilter, setIndustryFilter] = useState('all')

    const industries = ['all', ...Array.from(new Set(members.map(m => m.industry)))]

    const filteredMembers = members.filter(member => {
        return (
            (member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.companyName.toLowerCase().includes(searchTerm.toLowerCase())) &&
            (chapterFilter === 'all' || member.chapter.toLowerCase().replace(' ', '-') === chapterFilter) &&
            (industryFilter === 'all' || member.industry === industryFilter)
        )
    })

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Member Directory</h1>
                <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search by name or company..."
                            className="pl-8"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Select value={chapterFilter} onValueChange={setChapterFilter}>
                        <SelectTrigger className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Filter by Chapter" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Chapters</SelectItem>
                            <SelectItem value="london">London</SelectItem>
                            <SelectItem value="new-york">New York</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={industryFilter} onValueChange={setIndustryFilter}>
                        <SelectTrigger className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Filter by Industry" />
                        </SelectTrigger>
                        <SelectContent>
                            {industries.map(industry => (
                                <SelectItem key={industry} value={industry}>{industry === 'all' ? 'All Industries' : industry}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredMembers.map(member => (
                    <Card key={member.id} className="overflow-hidden transition-shadow hover:shadow-lg">
                        <CardHeader className="items-center p-6 text-center">
                            <Image
                                src={member.avatarUrl}
                                alt={`Avatar of ${member.name}`}
                                width={100}
                                height={100}
                                className="rounded-full"
                                data-ai-hint={member.avatarHint}
                            />
                            <CardTitle className="mt-4 text-xl">{member.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{member.companyName}</p>
                            <p className="text-xs font-semibold text-primary">{member.chapter}</p>
                        </CardHeader>
                        <CardContent className="p-6 pt-0 text-center">
                            <p className="mb-4 text-sm text-muted-foreground">{member.description}</p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {member.expertiseTags.map(tag => (
                                    <Badge key={tag} variant="secondary">{tag}</Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
