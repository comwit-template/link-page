import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import type { AdminMeetingAPI, MeetingItem } from '../../../src/services/admin/api/meeting'

const { faces, meet } = sampleData.content
// 모두 지어낸 이름이고 연락처는 자리표시다.
const samples = (): MeetingItem[] =>
  [
    ['한지우', 'jiwoo@example.com', '봄에 여는 작은 찻집이에요. 창가가 넓지 않은데 접힌 창 같은 걸 걸 수 있을지 궁금해요.', '목요일', '12분 전'],
    ['오도윤', '010-0000-0000', '촬영 날짜가 정해져서 배경 벽을 먼저 여쭤보고 싶어요.', '아무 때나', '2시간 전'],
    ['배수안', 'suan@example.com', '', '토요일', '어제'],
    ['서다온', '010-0000-0000', '선물할 전등갓을 직접 보고 고르고 싶어요.', '금요일', '3일 전'],
  ].map(([name, contact, memo, day, createdLabel], index) => ({
    id: String(index + 1),
    name,
    contact,
    memo,
    day,
    createdLabel,
    mode: meet.modes[index % meet.modes.length].name,
    faceLabel: faces[index % 2].label,
    answered: index === 3,
  }))
let rows = samples()

export const meeting = {
  findAll: fn<AdminMeetingAPI['findAll']>(),
  setAnswered: fn<AdminMeetingAPI['setAnswered']>(),
  remove: fn<AdminMeetingAPI['remove']>(),
} satisfies AdminMeetingAPI

export function resetMeetings(initial = samples()) {
  rows = initial
  meeting.findAll.mockReset().mockImplementation(async ({ answered }, { page, limit }) => {
    const items = rows.filter((item) => answered === null || item.answered === answered)
    return { items, total: items.length, page, limit, totalPages: 1, keepDays: meet.keepDays }
  })
  meeting.setAnswered.mockReset().mockImplementation(async (id, answered) => {
    rows = rows.map((item) => (item.id === id ? { ...item, answered } : item))
  })
  meeting.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
