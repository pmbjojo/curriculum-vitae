import Image from "next/image";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Address,
  Content,
  Department,
  Header,
  HeaderAction,
  HeaderDescription,
  HeaderTop,
  Institution,
  Period,
  Timeline,
  TimelineCard,
  Title,
} from "@/components/web/timeline";
import { resume } from "@/data";
import { shownOn } from "@/lib/surface";
import { displayInterval } from "@/lib/utils";

import { TaskDetails } from "./_components/task-details";

export default function ExperienceTab() {
  return (
    <Timeline>
      {shownOn(resume.experience, "web").map((e, i) => (
        <TimelineCard
          key={e.address.institution}
          index={i}
          className="flex flex-col gap-3"
        >
          <div className="flex items-center gap-3">
            <Image
              width={32}
              height={32}
              src={e.icon}
              alt={e.address.institution}
              className="size-8"
            />
            <Header className="w-full">
              <HeaderTop className="flex-col sm:flex-row">
                <Title>{e.title}</Title>
                <HeaderAction>{e.contract}</HeaderAction>
              </HeaderTop>
              <HeaderDescription>
                <Institution
                  institution={{ name: e.address.institution, url: e.website }}
                />
                <Address address={e.address} />
                <Department>{e.department}</Department>
                <Period>{displayInterval(e.dates)}</Period>
              </HeaderDescription>
            </Header>
          </div>
          <Content className="flex flex-col gap-2">
            <p>{e.description}</p>
            {e.methodologies.length > 0 && (
              <div>Méthodologies : {e.methodologies.join(", ")}</div>
            )}
            <Accordion multiple>
              {shownOn(e.tasks, "web").map((t) => (
                <AccordionItem value={t.title} key={t.title}>
                  <AccordionTrigger className="text-sm font-bold">
                    {t.title}
                  </AccordionTrigger>
                  <AccordionContent>
                    <TaskDetails task={t} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Content>
        </TimelineCard>
      ))}
    </Timeline>
  );
}
