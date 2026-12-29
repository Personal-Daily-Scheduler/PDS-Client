import { describe, expect, it } from "vitest";

import sanitizeHtml from "../../utils/sanitizeHtml";

describe("sanitizeHtml Test", () => {
  it("스크립트를 실행할 수 있는 태그와 속성을 제거해야 합니다.", () => {
    const html = "<img src=\"x\" onerror=\"alert(1)\"><script>alert(1)</script><a href=\"javascript:alert(1)\">링크</a>";

    expect(sanitizeHtml(html)).toBe("<img src=\"x\"><a>링크</a>");
  });

  it("에디터에서 적용한 스타일과 줄바꿈은 유지해야 합니다.", () => {
    const html = "<span style=\"font-weight: bold; color: rgb(255, 0, 0);\">오늘</span><br>회고";

    expect(sanitizeHtml(html)).toBe(html);
  });
});
