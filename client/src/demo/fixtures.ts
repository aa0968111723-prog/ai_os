const DEMO_USER_ID = "00000000-0000-0000-0000-000000000001";
const DEMO_GROUP_ID = "00000000-0000-0000-0000-000000000002";
const PROJECT_1_ID = "00000000-0000-0000-0000-000000000011";
const PROJECT_2_ID = "00000000-0000-0000-0000-000000000012";

const MOCK_DATE = new Date().toISOString();

export const demoFixtures: Record<string, unknown> = {
"auth.me": {
user: {
id: DEMO_USER_ID,
name: "面試示範帳號",
email: "demo@example.com",
avatarUrl: null,
themePreference: "light",
createdAt: MOCK_DATE,
isSuperAdmin: false,
mustChangePassword: false,
},
adminTeamIds: [],
groups: [
{
groupId: DEMO_GROUP_ID,
role: "member",
groupName: "示範工作群組",
},
],
flags: {},
myQuotaInfo: { budgetPoints: null, usedPoints: 0, weeklyPointsOverride: null },
},

"projects.list": [
{
id: PROJECT_1_ID,
groupId: DEMO_GROUP_ID,
name: "示範專案：法會宣傳影片",
title: "示範專案：法會宣傳影片",
kind: "video",
description: "這是一個示範用的專案。",
status: "active",
createdAt: MOCK_DATE,
updatedAt: MOCK_DATE,
archivedAt: null,
coverAssetId: null,
coverUrl: null,
myProjectRole: "editor",
},
{
id: PROJECT_2_ID,
groupId: DEMO_GROUP_ID,
name: "示範專案：日常宣導短片",
title: "示範專案：日常宣導短片",
kind: "video",
description: "僅供預覽介面操作。",
status: "active",
createdAt: MOCK_DATE,
updatedAt: MOCK_DATE,
archivedAt: null,
coverAssetId: null,
coverUrl: null,
myProjectRole: "editor",
},
],

"projects.get": {
id: PROJECT_1_ID,
groupId: DEMO_GROUP_ID,
name: "示範專案：法會宣傳影片",
title: "示範專案：法會宣傳影片",
kind: "video",
description: "這是一個示範用的專案。",
status: "active",
createdAt: MOCK_DATE,
updatedAt: MOCK_DATE,
archivedAt: null,
coverAssetId: null,
coverUrl: null,
myProjectRole: "editor",
},

"characters.list": [
{
id: "char-01",
projectId: PROJECT_1_ID,
name: "示範角色 A",
appearance: "穿著簡約白襯衫，氣質溫和。",
notes: "這是一個示範用的假角色。",
referenceAssetId: null,
referenceUrl: null,
createdAt: MOCK_DATE,
},
],

"scenePresets.list": [
{
id: "preset-01",
projectId: PROJECT_1_ID,
name: "示範場景：靜謐書房",
palette: "暖色調，木質",
lighting: "自然光",
referenceAssetId: null,
referenceUrl: null,
createdAt: MOCK_DATE,
},
],

"scenes.listByProject": [
{
id: "scene-01",
title: "鏡頭一",
orderIndex: 0,
durationSec: 5,
trimStartMs: 0,
trimEndMs: 5000,
status: "draft",
assetId: null,
prompt: "示範回放，非即時生成。靜謐書房內，角色A微笑看著鏡頭。",
voiceover: "大家好，這是示範內容。",
ambience: "輕柔風聲",
action: "微笑",
dialogue: "",
music: "平靜背景音",
characterIds: ["char-01"],
scenePresetIds: ["preset-01"],
propIds: [],
storySceneId: null,
camera: null,
performance: null,
lookIds: [],
expectedRev: 1,
},
],

"projects.assets": [],
"props.list": [],
"knowledge.list": [],
"schedule.list": [],
"quota.usage": { groupQuota: 1000, approvalThreshold: 100, groupBudget: null, members: [] },
"quota.my": { weekly: 0, total: 0, budget: null, weeklyOverride: null },
"options.byGroup": [],
};

// AppShell 首屏只打 sessionBoot.bootstrap（me + 未讀 + mock），需與 auth.me 一致
demoFixtures["sessionBoot.bootstrap"] = { me: demoFixtures["auth.me"], unreadTotal: 0, notifyUnread: 0, mockMode: true };
