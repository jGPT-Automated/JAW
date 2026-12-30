import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, FileCode2, Image as ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LightboxGrid from "@/components/kokonutui/lightbox-grid";
import { CopyField } from "@/hub/components/CopyField";
import { LoadError } from "@/hub/components/LoadError";

/** One design reference, as listed in public/design-files/index.json. */
interface Design {
  slug: string;
  title: string;
  project: string;
  kind: string;
  updated: string;
  description: string;
  preview: string | null;
  width?: number;
  height?: number;
  source: string | null;
  claude: string;
}

const INDEX = "/design-files/index.json";
const origin = typeof window === "undefined" ? "" : window.location.origin;

/**
 * Public design references: no sign-in, so any agent or person with the link can read them.
 * The list is a static file in the repo (public/design-files/), reviewed like code.
 */
export default function Designs() {
  const index = useQuery({
    queryKey: ["design-files"],
    queryFn: async () => {
      const res = await fetch(INDEX);
      if (!res.ok) throw new Error(`The design index answered ${res.status}`);
      return (await res.json()) as { updated: string; designs: Design[] };
    },
  });

  const projects = useMemo(() => {
    const map = new Map<string, Design[]>();
    for (const d of index.data?.designs ?? []) map.set(d.project, [...(map.get(d.project) ?? []), d]);
    return [...map];
  }, [index.data]);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-8 md:py-12">
      <header className="flex flex-col gap-3">
        <h1 className="text-heading-sm font-semibold">Design references</h1>
        <p className="max-w-2xl text-muted-foreground">
          Mock designs, prototypes and brand systems, by project. Each one has a screenshot and its original source, so
          an agent can read the real markup instead of guessing.
        </p>
        <div className="max-w-xl">
          <CopyField label="Index for agents (JSON)" value={`${origin}${INDEX}`} />
        </div>
      </header>

      {index.isPending ? (
        <Spinner className="text-muted-foreground" />
      ) : index.isError ? (
        <LoadError what="design references" error={index.error} onRetry={() => index.refetch()} />
      ) : (
        <Tabs defaultValue={projects[0]?.[0]}>
          <TabsList>
            {projects.map(([name, items]) => (
              <TabsTrigger key={name} value={name}>
                {name} <span className="tabular-nums text-muted-foreground">{items.length}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          {projects.map(([name, items]) => {
            const shots = items.filter((d) => d.preview);
            return (
              <TabsContent key={name} value={name} className="mt-6 flex flex-col gap-8">
                {shots.length > 0 && (
                  <LightboxGrid
                    images={shots.map((d) => ({
                      src: d.preview!,
                      alt: d.title,
                      width: d.width ?? 1280,
                      height: d.height ?? 900,
                      caption: `${d.title} · ${d.kind}`,
                    }))}
                  />
                )}
                <ItemGroup className="gap-2">
                  {items.map((d) => (
                    <Item key={d.slug} variant="outline" className="rounded-xl" id={d.slug}>
                      <ItemMedia variant="image" className="rounded-md">
                        {d.preview ? <img src={d.preview} alt="" className="object-cover object-top" /> : <FileCode2 />}
                      </ItemMedia>
                      <ItemContent className="min-w-0">
                        <ItemTitle>
                          {d.title} <Badge variant="outline">{d.kind}</Badge>
                        </ItemTitle>
                        <ItemDescription className="line-clamp-none">{d.description}</ItemDescription>
                      </ItemContent>
                      <ItemActions className="flex-wrap">
                        {d.preview && (
                          <a className="inline-flex items-center gap-1 text-caption hover:underline" href={d.preview} target="_blank" rel="noreferrer">
                            <ImageIcon className="size-4" /> Screenshot
                          </a>
                        )}
                        {d.source && (
                          <a className="inline-flex items-center gap-1 text-caption hover:underline" href={d.source} target="_blank" rel="noreferrer">
                            <FileCode2 className="size-4" /> Source
                          </a>
                        )}
                        <a className="inline-flex items-center gap-1 text-caption text-muted-foreground hover:underline" href={d.claude} target="_blank" rel="noreferrer">
                          <ExternalLink className="size-4" /> Claude (owner)
                        </a>
                      </ItemActions>
                    </Item>
                  ))}
                </ItemGroup>
              </TabsContent>
            );
          })}
        </Tabs>
      )}
    </main>
  );
}
