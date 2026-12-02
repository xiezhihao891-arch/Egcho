import type { NumberKind } from "./emergency-numbers";
import { phrasesFor, type Phrase } from "./help-phrases";

export type SituationId =
  | "lost-property"
  | "lost-person"
  | "fraud"
  | "theft"
  | "medical"
  | "traffic"
  | "threat";

export type Situation = {
  id: SituationId;
  titleZh: string;
  kind: NumberKind;
  whatToDoZh: string;
};

export const SITUATIONS: Situation[] = [
  {
    id: "lost-property",
    titleZh: "护照或东西丢了",
    kind: "police",
    whatToDoZh:
      "先在丢失地点附近再找一遍，并向酒店或附近工作人员说明。护照或证件丢了，应尽快报警以便挂失，并联系自己国家的使领馆。报警时说明自己是旅客、丢了什么、大概在哪里丢失。不要在电话里向陌生人转账，也不要说出完整银行卡密码。",
  },
  {
    id: "lost-person",
    titleZh: "走丢了",
    kind: "police",
    whatToDoZh:
      "尽量停在灯光较好、有人的地方，不要再随意走动。向警察说明你是旅客、已经走丢，以及你现在大概在哪里。如果是同伴走散，说明最后见面的地点和对方特征。可以同时打开手机定位，或向酒店求助。",
  },
  {
    id: "fraud",
    titleZh: "被诈骗",
    kind: "police",
    whatToDoZh:
      "先停止转账或再付款。保留聊天记录、转账凭证和对方账号。向警察说明自己是旅客、怎样被骗、损失了什么。不要把验证码或完整银行卡信息告诉刚认识的人。如果证件也涉及其中，一并说明。",
  },
  {
    id: "theft",
    titleZh: "钱包或手机被偷",
    kind: "police",
    whatToDoZh:
      "先确认人身安全，再报警。说明被偷的是钱包还是手机、大约在哪里发生。银行卡和支付软件应尽快挂失或冻结。如果护照一并被偷，按证件丢失处理，并联系使领馆。",
  },
  {
    id: "medical",
    titleZh: "需要医疗急救",
    kind: "ambulance",
    whatToDoZh:
      "这是急救情况，请立即拨打当地急救电话。说明有人受伤或病重，以及你现在大概在哪里。保持电话畅通，按接线员的提示做。不要随意移动严重受伤的人，除非现场仍有危险。",
  },
  {
    id: "traffic",
    titleZh: "发生交通事故",
    kind: "police",
    whatToDoZh:
      "先确认自己和他人是否受伤。有人受伤就同时求助急救。在安全的前提下留在现场，并向警察说明发生了交通事故、地点和是否有人受伤。尽量留下现场照片和对方车辆信息，不要与对方发生冲突。",
  },
  {
    id: "threat",
    titleZh: "人身安全受到威胁",
    kind: "police",
    whatToDoZh:
      "先离开危险，到人多、有灯光的地方。立即向当地警察求助，说明你是旅客、感到危险、现在大概在哪里。不要与对方争执。如果可以，让附近的人陪同你。",
  },
];

export function situationById(id: string): Situation | undefined {
  return SITUATIONS.find((s) => s.id === id);
}

export function builtInPhrases(
  id: SituationId,
  lang: string,
  place: string | null,
): { lang: string; phrases: Phrase[]; usedFallback: boolean } {
  return phrasesFor(id, lang, place);
}
