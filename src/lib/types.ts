export type Member = {
  id: string;
  name: string;
  chapter: 'London' | 'New York' | 'Global';
  industry: string;
  companyName: string;
  website: string;
  description: string;
  expertiseTags: string[];
  needs: string[];
  offers: string[];
  avatarUrl: string;
  avatarHint: string;
};

export type Event = {
  id: string;
  title: string;
  chapter: 'London' | 'New York' | 'Global';
  date: string;
  time: string;
  timezone: string;
  location: string;
  imageUrl: string;
  imageHint: string;
};

export type Resource = {
  id: string;
  title: string;
  chapter: 'London' | 'New York' | 'Global';
  category: string;
  type: 'PDF' | 'Video' | 'Link' | 'Document';
  url: string;
};
