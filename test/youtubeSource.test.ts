/** @jest-environment jsdom */
import { parseYoutubeID } from "../src/utils/youtubeSource";
import { pagePortSource } from "../src/requests/pagePortSource";

const id = "Abc_567-890";
test.each([
    id, " " + id + " ", "https://youtu.be/" + id + "?si=xyz", "youtu.be/" + id,
    "https://www.youtube.com/watch?t=30&v=" + id, "https://m.youtube.com/shorts/" + id,
    "https://www.youtube.com/tv#/watch?v=" + id, "https://music.youtube.com/watch?v=" + id,
    encodeURIComponent("https://www.youtube.com/embed/" + id),
])("parses a single video from %s", text => expect(parseYoutubeID(text)).toBe(id));

test.each([
    "", "%xx", id + "x", "https://example.org/" + id, "https://example.org/watch?v=" + id,
    "https://youtube.com.example.com/watch?v=" + id, "https://youtube.com/shorts/" + id + "x",
    "https://youtube.com/clip/" + id, "https://youtube.com/channel/" + id,
    "https://youtube.com/watch?v=" + id + "&v=abcdefghijk", "ftp://youtu.be/" + id,
])("does not mistake %s for a source video", text => expect(parseYoutubeID(text)).toBeNull());

test("visible text and link destinations must agree on one source", () => {
    document.body.innerHTML = '<div id="v_desc"><div class="desc-info-text"></div></div>';
    const description = document.querySelector(".desc-info-text");
    description.textContent = "https://example.org/watch?v=" + id;
    expect(pagePortSource()).toBeNull();
    description.textContent = "（https://youtu.be/" + id + "）";
    const link = document.createElement("a");
    link.href = "https://www.youtube.com/watch?v=" + id;
    description.append(link);
    expect(pagePortSource()).toBe(id);
    link.href = "https://youtu.be/abcdefghijk";
    expect(pagePortSource()).toBeNull();
});
