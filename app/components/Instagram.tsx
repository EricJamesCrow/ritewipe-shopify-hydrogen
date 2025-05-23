import {Image} from '@shopify/hydrogen-react';

type InstaItem = {
  permalink: string;
  mediaUrl: string;
};

interface InstaFeedProps {
  posts: InstaItem[];
}

function getMediaType(url: string | undefined | null): string {
  if (!url) {
    return 'UNKNOWN';
  }

  const videoExtensions = ['.mp4', '.mov', '.avi'];
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif'];
  const lowercaseUrl = url.toLowerCase();

  if (videoExtensions.some((ext) => lowercaseUrl.includes(ext))) {
    return 'VIDEO';
  } else if (imageExtensions.some((ext) => lowercaseUrl.endsWith(ext))) {
    return 'IMAGE';
  } else {
    return 'UNKNOWN';
  }
}

export function InstaFeed({posts}: InstaFeedProps) {
  if (posts.length === 0) return null;
  return (
    <div className="mx-auto">
      <header className="text-center mb-8 flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 text-center">
          Follow us on Instagram
        </h2>
        <p className="text-base text-gray-500">@xandraswimwear</p>
      </header>
      <div className="grid grid-cols-2 gap-0 lg:grid-cols-4">
        {posts.map((post) => (
          <a
            key={post.permalink}
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden group"
          >
            {getMediaType(post.mediaUrl) === 'VIDEO' ? (
              <video
                src={post.mediaUrl}
                autoPlay
                loop
                muted
                // webkit-playsinline="true"
                playsInline
                className="rounded-none h-full w-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            ) : (
              // TODO: Improve alt text for posts
              <Image
                src={post.mediaUrl}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                loading="eager"
                alt="Xandra Swimwear Instagram post"
                aspectRatio="201/356"
                className="rounded-none h-full w-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            )}
            <div className="absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
              {/* Instagram SVG Logo */}
              <img src="/ig.png" alt="Instagram Logo" className="h-6 w-6" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export async function fetchInstaFeed(
  id: string,
  access_token: string,
): Promise<InstaItem[]> {
  try {
    const res = await fetch(
      `https://graph.instagram.com/me/media?access_token=${access_token}`,
    );
    const json: any = await res.json();

    if (json.error) {
      console.error(json.error);
      return [];
    }

    const instaPosts: InstaItem[] = [];
    let i = 0;
    let count = 0;

    while (count < 8 && i < json.data.length) {
      const item = json.data[i];
      const instaItem = await fetchInstaMedia(item.id, access_token);

      if (instaItem.mediaUrl && instaItem.permalink) {
        instaPosts.push(instaItem);
        count++;
      }

      i++;
    }

    console.log('Fetched Insta posts:', instaPosts);
    return instaPosts;
  } catch (error) {
    console.error('Error fetching Insta posts', error);
    return [];
  }
}

async function fetchInstaMedia(id: string, access_token: string) {
  const res = await fetch(
    `https://graph.instagram.com/${id}/?access_token=${access_token}&fields=media_url,permalink`,
  );
  const json: any = await res.json();
  // should validate json here
  const instaItem: InstaItem = {
    permalink: json.permalink,
    mediaUrl: json.media_url,
  };

  return instaItem;
}
