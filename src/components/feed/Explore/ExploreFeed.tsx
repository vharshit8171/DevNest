"use client";

import { useMemo, useState } from "react";
import ExploreSidebar from "./ExploreSideBar";
import ExploreNavigation from "./ExploreNavigation";
import ExploreEmptyState from "./ExploreEmptyState";
import {
    communities,
    people,
    Exploreprojects,
    topics,
    type ExploreTab,
} from "@/data/constants";
import TopicSection from "./TopicSection";
import ProjectSection from "./ProjectSection";
import CommunitySection from "./CommunitySection";

function toggleValue(
    value: string,
    current: string[],
    setValue: (next: string[]) => void,
) {
    setValue(
        current.includes(value)
            ? current.filter((item) => item !== value)
            : [...current, value],
    );
}

export default function ExploreFeed() {
    const [activeTab, setActiveTab] = useState<ExploreTab>("For you");
    const [query, setQuery] = useState("");
    const [following, setFollowing] = useState<string[]>([]);
    const [joined, setJoined] = useState<string[]>([]);

    const term = query.trim().toLowerCase();

    const visibleTopics = useMemo(
        () =>
            topics.filter((item) =>
                `${item.name} ${item.tag} ${item.detail}`
                    .toLowerCase()
                    .includes(term),
            ),
        [term],
    );

    const visiblePeople = useMemo(
        () =>
            people.filter((item) =>
                `${item.name} ${item.handle} ${item.role}`
                    .toLowerCase()
                    .includes(term),
            ),
        [term],
    );

    const visibleCommunities = useMemo(
        () =>
            communities.filter((item) =>
                `${item.name} ${item.detail} ${item.topics}`
                    .toLowerCase()
                    .includes(term),
            ),
        [term],
    );

    const visibleProjects = useMemo(
        () =>
            Exploreprojects.filter((item) =>
                `${item.name} ${item.detail} ${item.meta}`
                    .toLowerCase()
                    .includes(term),
            ),
        [term],
    );

    const showTopics =
        activeTab === "For you" || activeTab === "Topics";

    const showPeople =
        activeTab === "For you" || activeTab === "People";

    const showCommunities =
        activeTab === "For you" || activeTab === "Communities";

    const showProjects =
        activeTab === "For you" || activeTab === "Projects";

    const hasResults =
        (showTopics && visibleTopics.length > 0) ||
        (showPeople && visiblePeople.length > 0) ||
        (showCommunities && visibleCommunities.length > 0) ||
        (showProjects && visibleProjects.length > 0);

    return (
        <main className="min-w-0 flex-1 bg-background text-foreground">
            <div className="mx-auto flex w-full max-w-360 flex-col px-2 sm:px-3 lg:px-4">

                <div className="w-full min-w-0">
                    <ExploreNavigation
                        query={query}
                        onQueryChange={setQuery}
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                    />
                </div>

                <div className="w-full min-w-0">
                    {hasResults ? (
                        <div className="grid grid-cols-1 items-start gap-3.5 xl:grid-cols-[minmax(0,3fr)_minmax(220px,1fr)]">

                            <div className="min-w-0 space-y-3.5">

                                {showTopics && visibleTopics.length > 0 && (
                                    <TopicSection
                                        topics={visibleTopics}
                                        onBrowse={() => setActiveTab("Topics")}
                                        onSelectTopic={setQuery}
                                    />
                                )}

                                {/* {showPeople && visiblePeople.length > 0 && (
                                    <PeopleSection
                                        people={visiblePeople}
                                        following={following}
                                        onToggleFollow={(name) =>
                                            toggleValue(name, following, setFollowing)
                                        }
                                    />
                                )} */}

                                {showCommunities && visibleCommunities.length > 0 && (
                                    <CommunitySection
                                        communities={visibleCommunities}
                                        joined={joined}
                                        onToggleJoin={(name) =>
                                            toggleValue(name, joined, setJoined)
                                        }
                                        onSeeAll={() => setActiveTab("Communities")}
                                    />
                                )}

                                {/* {showProjects && visibleProjects.length > 0 && (
                                    <ProjectSection projects={visibleProjects} />
                                )} */}
                               
                            </div>

                            <aside className="min-w-0 space-y-6">
                                <ExploreSidebar
                                    onSelectTag={setQuery}
                                />
                            </aside>

                        </div>
                    ) : (
                        <ExploreEmptyState onClear={() => setQuery("")} />
                    )}
                </div>

            </div>
        </main>
    );
}