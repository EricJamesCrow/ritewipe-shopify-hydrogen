import type {LoaderFunctionArgs} from '@shopify/remix-oxygen';
import NotFound from '~/components/NotFound';

export async function loader({request}: LoaderFunctionArgs) {
  throw new Response(`${new URL(request.url).pathname} not found`, {
    status: 404,
  });
}

export default function CatchAllPage() {
  return (
    <NotFound
      status={404}
      message="Sorry, we couldn’t find the page you’re looking for."
    />
  );
}
