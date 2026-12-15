/* Fantasy library — KR / EN switch.
 * Loaded by every page. Keeps the Korean source text as it is and swaps what is shown:
 * a dictionary of exact strings plus a few patterns for strings that contain numbers.
 * The choice is remembered (localStorage "fl-lang") and can be forced with ?lang=en or ?lang=kr.
 */
(function () {
  'use strict';
  var KEY = 'fl-lang';
  var DICT = {
"별을 삼킨 도서관": "The Library That Swallowed the Stars",
"엘리안 바스켈": "Elian Baskel",
"밤마다 책장 사이로 별이 떨어지는 도서관의 사서가 마지막 한 권을 지키는 이야기": "The story of a librarian who guards the very last book in a library where stars fall between the shelves every night.",
"별이 떨어지는 밤이면 도서관의 책들이 한 권씩 빛을 잃는다. 견습 사서 이안은 책이 전부 꺼지기 전에 별이 어디서 오는지 밝히려고 금서 구역의 문을 연다. 그 안에서 그는 도서관이 사실 별을 삼켜 기억을 보존하는 거대한 존재라는 것을 알게 된다. 마지막 한 권을 지키려면 이안은 자신의 기억 하나를 책에 내어주어야 한다.": "On nights when stars fall, the library's books lose their light one by one. Ian, an apprentice librarian, opens the door to the forbidden section to learn where the stars come from before every book goes dark. Inside, he discovers that the library is really a vast being that swallows stars to preserve memories. To protect the last book, Ian must give up one of his own memories to it.",
"잿빛 왕관의 계승자": "Heir to the Ashen Crown",
"로웬 드 카스타리": "Rowen de Castari",
"불타 버린 왕국의 왕관을 쓰게 된 서기관의 아들과 침묵하는 용의 계약": "A scribe's son who ends up wearing the crown of a burned kingdom, and his pact with a silent dragon.",
"왕국이 하룻밤에 불타 사라지고, 기록을 맡던 서기관의 아들 테오만 살아남는다. 잿더미 속에서 주운 왕관을 쓰자 그는 수백 년간 말이 없던 용의 목소리를 듣게 된다. 용은 왕관의 주인에게만 힘을 빌려주고, 대가로 한 가지 진실을 요구한다. 왕국을 태운 불이 누구의 손에서 시작되었는지 알게 될 때 테오는 왕관을 쓸지 버릴지 선택해야 한다.": "The kingdom burns to nothing in a single night, and only Theo, the son of the royal scribe, survives. When he puts on a crown found in the ashes, he hears the voice of a dragon that has been silent for hundreds of years. The dragon lends its strength only to the crown's owner, and in return demands one truth. When Theo learns whose hand started the fire that destroyed the kingdom, he must choose whether to wear the crown or cast it away.",
"달그림자 연금술사": "The Moon-Shadow Alchemist",
"세레나 밀포드": "Serena Milford",
"달빛으로만 금속을 빚는 연금술사가 자신의 그림자를 되찾기 위해 떠나는 여정": "An alchemist who shapes metal only by moonlight sets out to recover her stolen shadow.",
"연금술사 마레는 보름달 아래에서만 금속을 만들 수 있는데, 어느 날 자신의 그림자가 도둑맞은 것을 알게 된다. 그림자 없이는 달빛이 그녀를 알아보지 못해 작업이 멈춘다. 마레는 그림자를 쫓아 낡은 유랑 극단과 거울 시장을 지나 달의 뒷면으로 이어지는 길에 오른다. 그림자를 되찾은 그녀는 그것이 도둑맞은 것이 아니라 스스로 떠난 것임을 깨닫는다.": "The alchemist Mare can forge metal only under a full moon, until one day she discovers her shadow has been stolen. Without it, the moonlight no longer recognizes her and her work comes to a halt. Mare follows the shadow past a worn-out travelling troupe and a market of mirrors, onto a road that leads to the far side of the moon. When she finally gets it back, she realizes it was never stolen. It had left of its own will.",
"용의 마지막 문장": "The Dragon's Last Sentence",
"카일런 오르벨": "Kyleran Orbel",
"용의 언어를 읽을 수 있는 마지막 번역가와 사라져 가는 고대 문장들": "The last translator who can read the language of dragons, and the ancient sentences that are fading away.",
"용의 언어를 읽는 사람은 이제 번역가 사라 한 명뿐이다. 용들이 남긴 문장이 하나씩 지워지는 동안 그녀는 마지막 문장이 새겨진 동굴을 찾아 북쪽 산맥으로 간다. 그 문장은 용이 세상을 떠난 이유가 아니라 돌아올 방법을 담고 있었다. 사라가 문장을 읽는 순간 그녀의 목소리는 사람의 것이 아니게 된다.": "Sara, a translator, is now the only person who can read the language of dragons. As the sentences the dragons left behind are erased one by one, she travels to the northern mountains to find the cave where the last sentence is carved. That sentence holds not the reason the dragons left the world, but the way for them to return. The moment Sara reads it, her voice stops being a human one.",
"소금바다의 지도 제작자": "The Cartographer of the Salt Sea",
"이솔데 하르보": "Isolde Harbo",
"파도마다 모양이 바뀌는 바다의 지도를 그리는 여인과 길 잃은 함대의 기록": "A woman who draws maps of a sea whose shape changes with every wave, and the record of a lost fleet.",
"소금바다는 파도가 칠 때마다 섬의 위치가 달라져서 어떤 지도도 사흘을 못 간다. 지도 제작자 넬라는 사흘짜리 지도를 팔며 살다가, 3년 전 사라진 함대가 보낸 신호를 받는다. 그녀는 매일 새로 그린 지도를 들고 함대를 찾아 나서고, 그릴 때마다 지도 위의 바다가 조금씩 그녀를 닮아 간다. 함대를 만났을 때 넬라는 지도 그리기를 멈춰야 길이 보인다는 것을 알게 된다.": "In the Salt Sea, the islands shift position with every wave, so no map lasts more than three days. The cartographer Nella lives by selling three-day maps until she receives a signal from a fleet that vanished three years ago. She sets out to find the fleet with a freshly drawn map every day, and each time she draws, the sea on the map grows a little more like her. When she finally meets the fleet, Nella learns that the way only appears once she stops drawing maps.",
"불씨를 훔친 아이": "The Child Who Stole the Ember",
"바렌 아쉬포드": "Varen Ashford",
"꺼져 가는 세계의 마지막 불씨를 품고 도망치는 고아 소년의 모험": "The adventure of an orphan boy who flees with the last ember of a dying world.",
"세계의 모든 불이 꺼진 겨울, 고아 소년 하루는 신전의 제단에서 마지막 불씨를 훔쳐 달아난다. 불씨를 되찾으려는 신관들과 불씨를 쓰려는 도적단이 그를 쫓는다. 하루는 가는 곳마다 얼어붙은 마을에 불을 나눠 주지만, 나눌수록 불씨는 작아진다. 마지막 마을에 이르러 소년은 불씨가 꺼지는 대신 모두의 가슴에 옮겨 붙기를 택한다.": "In a winter when every fire in the world has gone out, an orphan boy named Haru steals the last ember from a temple altar and runs. Priests who want the ember back and a band of thieves who want to use it chase him. Haru shares the fire with every frozen village he passes, but the more he shares, the smaller the ember becomes. In the last village, the boy chooses to let the ember pass into everyone's hearts rather than burn out.",
"유리 숲의 속삭임": "Whispers of the Glass Forest",
"나디아 벨로르": "Nadia Belor",
"투명한 나무가 사람의 기억을 비추는 숲에서 벌어지는 실종 사건": "A disappearance case in a forest where transparent trees reflect people's memories.",
"투명한 나무들이 사람의 기억을 비추는 유리 숲에서 마을 사람이 하나둘 사라진다. 숲지기 에리가 사건을 쫓다가 사라진 이들의 기억이 나무 속에 갇혀 있는 것을 본다. 나무에 갇힌 기억은 가장 소중한 순간이라서, 사람들은 스스로 숲에 걸어 들어갔다. 에리는 실종자들을 데려올 수 있지만 그러려면 그들이 두고 온 가장 행복한 기억을 깨뜨려야 한다.": "In the Glass Forest, where transparent trees reflect people's memories, villagers vanish one after another. The forest keeper Eri follows the case and sees that the missing people's memories are trapped inside the trees. The trapped memories are their most precious moments, so the people walked into the forest on their own. Eri can bring the missing back, but only by shattering the happiest memory each of them left behind.",
"폐허의 기사단 연대기 1권": "Chronicles of the Ruined Knights, Vol. 1",
"토르빈 에그란트": "Torvin Egrant",
"이름을 잃은 기사단이 무너진 성채에서 맹세를 다시 쓰는 대서사의 시작": "The beginning of an epic in which a knightly order that has lost its name rewrites its oath in a fallen fortress.",
"성채가 무너지고 기사단은 이름을 잃은 채 폐허에 남는다. 마지막 기사 단장 오르가는 흩어진 기사들을 찾아 맹세문을 다시 쓰려고 한다. 하지만 새로 모인 이들은 옛 맹세를 지킨 자들이 아니라 어기고 도망친 자들이다. 1권은 그들이 서로를 믿지 못한 채 첫 번째 성문 앞에 서는 장면에서 끝난다.": "The fortress falls, and the knightly order is left in the ruins having lost its name. The last commander, Orga, tries to find the scattered knights and rewrite the oath. But those who gather are not the ones who kept the old oath. They are the ones who broke it and ran. Volume One ends with them standing before the first gate, unable to trust one another.",
"마녀의 찻집, 저녁 여섯 시": "The Witch's Teahouse, Six O'Clock in the Evening",
"미라벨 윈터스": "Mirabel Winters",
"숲 어귀 찻집에서 손님의 소원을 차 한 잔으로 바꿔 주는 마녀의 일상": "The daily life of a witch at a teahouse on the forest's edge, who turns her guests' wishes into a cup of tea.",
"숲 어귀의 작은 찻집은 저녁 여섯 시에만 문을 연다. 마녀 요하는 손님이 속으로 바라는 것을 한 잔의 차로 우려내 주지만, 그 소원이 이루어지는지는 알려 주지 않는다. 연작 단편처럼 이어지는 열두 명의 손님은 저마다 다른 차를 마시고 다른 밤으로 돌아간다. 마지막 장에서 요하 자신이 처음 찻집에 들어온 손님이었다는 사실이 밝혀진다.": "The small teahouse at the edge of the forest opens only at six in the evening. The witch Yoha brews what each guest secretly wishes for into a cup of tea, but never tells them whether the wish comes true. Twelve guests, arriving like a linked series of short stories, each drink a different tea and return to a different night. In the final chapter, it is revealed that Yoha herself was once the first guest to walk into the teahouse.",
"시간을 먹는 시계탑": "The Clock Tower That Eats Time",
"에드릭 팰모어": "Edric Palmore",
"도시의 시간을 조금씩 갉아먹는 시계탑을 멈추려는 수리공의 이야기": "A repairman tries to stop a clock tower that is slowly gnawing away the city's time.",
"도시 한가운데 시계탑이 종을 칠 때마다 시민들은 하루의 몇 분을 잃는다. 시계 수리공 비토는 그 사실을 알아챈 유일한 사람으로, 탑을 멈추려 하지만 아무도 믿지 않는다. 그는 탑 안쪽에서 지금까지 먹힌 시간이 쌓인 방을 발견한다. 시간을 되돌려줄 수는 있지만 그러면 도시가 지금의 모습으로 존재할 수 없게 된다.": "Every time the clock tower at the heart of the city tolls, its citizens lose a few minutes of their day. The clock repairer Vito is the only one who has noticed, and though he tries to stop the tower, no one believes him. Inside it, he finds a room where all the time devoured so far has piled up. He could give the time back, but then the city could no longer exist as it is now.",
"북쪽 설원의 늑대왕": "The Wolf King of the Northern Snowfields",
"하르가 스벤달": "Harga Svendal",
"눈보라 속에서 인간과 늑대의 경계를 오가는 왕의 전설": "The legend of a king who crosses the line between human and wolf in the blizzards.",
"북쪽 설원을 다스리는 왕은 눈보라가 치는 밤이면 늑대로 변한다. 신하들은 그 사실을 숨긴 채 왕을 지키지만, 변하는 시간이 해마다 길어진다. 왕은 늑대가 되었을 때만 만나는 소녀와 약속을 하고, 그 약속을 지키려면 왕관을 내려놓아야 한다. 마지막 겨울에 왕은 어느 쪽이 진짜 자신인지 정하지 않기로 한다.": "The king who rules the northern snowfields turns into a wolf on blizzard nights. His retainers hide the secret and protect him, but the time he spends transformed grows longer every year. The king makes a promise to a girl he meets only as a wolf, and keeping it would mean laying down his crown. In the last winter, the king decides not to choose which of them is the real him.",
"꿈꾸는 대장장이의 검": "The Dreaming Blacksmith's Swords",
"리아 도르넬": "Lia Dornel",
"잠들 때마다 한 자루씩 검을 벼려 내는 대장장이와 그 검들의 주인을 찾는 여정": "A blacksmith who forges one sword each time he falls asleep, and his journey to find the swords' owners.",
"대장장이 카엔은 잠들 때마다 꿈속에서 검을 한 자루씩 벼리고, 깨어나면 그 검이 작업대 위에 놓여 있다. 검들은 저마다 주인이 정해져 있는 듯 이상하게 떨리며 방향을 가리킨다. 카엔은 검 일곱 자루를 들고 주인을 찾아 길을 나서고, 만나는 사람마다 검이 그들의 가장 숨기고 싶은 모습을 비추는 것을 본다. 마지막 검은 아직 벼려지지 않았고, 그 주인은 카엔 자신이다.": "Kaen the blacksmith forges one sword in his dreams each time he sleeps, and when he wakes it is lying on his workbench. The swords tremble strangely and point in a direction, as if each already had its owner. Kaen sets off with seven swords to find their owners, and everyone he meets sees the sword reflect the self they most want to hide. The last sword has not yet been forged, and its owner is Kaen himself.",
"구름 위 서점의 비밀 장부": "The Secret Ledger of the Bookshop Above the Clouds",
"오스카 린델": "Oscar Lindel",
"하늘을 떠다니는 서점의 장부에 적힌, 존재하지 않는 책들의 목록": "A list of books that do not exist, written in the ledger of a bookshop drifting through the sky.",
"구름 위를 떠다니는 서점에는 팔린 적 없는 책들의 이름만 적힌 비밀 장부가 있다. 신입 점원 릴리는 장부의 책들이 아직 쓰이지 않은 책이라는 것을 알아챈다. 손님이 서점에 들어와 찾는 책이 장부에 있으면, 서점은 그 책이 쓰일 때까지 하늘을 돌며 기다린다. 장부의 마지막 줄에는 릴리가 지금 읽고 있는 이 이야기의 제목이 적혀 있다.": "The bookshop floating above the clouds keeps a secret ledger that holds only the names of books that have never been sold. Lily, a new clerk, realizes that the books in the ledger are ones that have not been written yet. If a book a customer asks for is in the ledger, the bookshop circles the sky and waits until that book is written. On the ledger's final line is the title of the very story Lily is reading now.",
"가짜 책들의 왕국": "The Kingdom of Fake Books",
"책 속에서만 존재하는 왕국이 독자 없이도 살아남는 방법을 찾는 짧은 우화": "A short fable about a kingdom that exists only inside a book, and how it finds a way to survive without readers.",
"책 속에만 존재하는 왕국은 누군가 읽어 줄 때만 살아 움직인다. 독자가 끊긴 날부터 왕국의 사람들은 하나씩 굳어 가고, 왕은 스스로를 읽어 줄 이야기를 만들기로 한다. 신하들은 서로가 서로의 독자가 되어 하루씩 번갈아 읽고 읽히며 버틴다. 그렇게 왕국은 더 이상 독자가 필요 없는 책이 되지만, 그 책을 펼치는 사람은 아무도 없다.": "A kingdom that exists only inside a book comes alive only when someone reads it. From the day the readers stop coming, its people harden one by one, and the king decides to create a story that will read him. The courtiers survive by becoming each other's readers, taking turns reading and being read, day by day. In this way the kingdom becomes a book that no longer needs a reader, but no one is left to open it.",
"폐허의 기사단 연대기 2권": "Chronicles of the Ruined Knights, Vol. 2",
"안개 숲의 열쇠지기": "Keeper of the Keys of the Misty Forest",
"노아 하르트": "Noah Hart",
"유리 마법사의 탑": "The Glass Mage's Tower",
"북쪽 바다의 연대기": "Chronicle of the Northern Sea",
"꺼진 별들의 서가": "Bookshelf of the Extinguished Stars",
"달빛 도서관": "The Moonlight Library",
"미라벨 윙터스": "Mirabel Winters",
"이 사이트는 가상의 서점입니다. 책과 가격, 주문은 모두 허구이며 실제 판매나 결제는 이루어지지 않습니다.": "This is a fictional bookshop. All books, prices and orders are made up, and no real sales or payments take place.",
"판매": "For Sale",
"구입": "We Buy",
"번역": "Translation",
"페이지 이동": "Page navigation",
"내 책방": "My bookshop",
"닫기": "Close",
"소개": "About",
"활동": "Activities",
"연락처": "Contact",
"01 — 소개": "01 — About",
"02 — 활동": "02 — Activities",
"03 — 연락처": "03 — Contact",
"판타지를 찾으러 왔니?": "Came looking for fantasy?",
"전세계의 판타지 소설을 모아왔습니다.": "We've gathered fantasy novels from all over the world.",
"이곳은 판타지 책만 다루는 서점입니다. 누구나 아는 대작은 물론, 소수만 찾는 마니악한 작품까지 구합니다. 전세계의 책을 사들이고 다시 파는 일을 통해, 국경과 언어에 상관없이 판타지가 필요한 사람에게 책을 이어 줍니다.": "This is a bookshop that deals only in fantasy. We hunt down the great works everyone knows, and the obscure, cult-favorite ones that only a few readers seek out. By buying and reselling books from around the world, we connect fantasy with the people who need it, whatever the country or language.",
"판타지 소설을 판매합니다.": "We sell fantasy novels.",
"당신의 판타지 소설을 사들입니다.": "We buy your fantasy novels.",
"판타지 소설을 번역합니다.": "We translate fantasy novels.",
"주소를 누르면 메일 앱이 열립니다.": "Click the address to open your mail app.",
"구하는 책이 있거나, 팔고 싶은 책이 있거나, 번역이 필요하다면 편하게 연락 주세요.": "Looking for a book, hoping to sell one, or in need of a translation? Feel free to get in touch.",
"책 문의 · 번역 의뢰": "Book inquiries · Translation requests",
"찾는 책이나 번역할 책이 있다면 메일로 알려 주세요.": "If you're after a book, or have one to be translated, let us know by email.",
"책 팔기 편지": "Letter to Sell a Book",
"팔고 싶은 책의 제목과 상태를 편지로 보내 주세요.": "Send us a letter with the title and condition of the book you'd like to sell.",
"찾는 책 이름이나 작가를 입력하세요": "Enter a book title or author",
"검색": "Search",
"줄거리": "Plot",
"내 서재": "My Library",
"장바구니에서 빼기": "Remove from cart",
"결제를 기다리는 책이 없습니다. 책 상세에서": "No books are waiting for checkout. In a book's details, press",
"장바구니 담기": "Add to cart",
"를 눌러 보세요.": ".",
"합계": "Total",
"즐겨찾기": "Favorites",
"즐겨찾기 해제": "Remove from favorites",
"책 상세 화면에서 ♡를 누르면 여기에 모입니다.": "Press ♡ on a book's detail view and it will be collected here.",
"아직 서재에 꽂힌 책이 없습니다.": "No books on your shelf yet.",
"주문이 접수되었습니다": "Your order has been received",
"결제 금액": "Amount paid",
"책들이 내 서재에 꽂혔습니다.": "The books have been placed on your shelf.",
"내 서재 보기": "View my library",
"계속 둘러보기": "Keep browsing",
"장바구니에 담았습니다. 내 서재에서 한 번에 결제할 수 있습니다.": "Added to your cart. You can check out everything at once from My Library.",
"보유 중": "Owned",
"장바구니": "Cart",
"주문 완료": "Order complete",
"♥ 즐겨찾기 해제": "♥ Remove favorite",
"♡ 즐겨찾기": "♡ Favorite",
"이미 서재에 있습니다": "Already in your library",
"장바구니에 담김": "In your cart",
"바로 구매": "Buy now",
"한 번에 결제하기": "Check out all at once",
"아직 등록된 물건이 없습니다.": "Nothing has been listed yet.",
"검색 결과가 없습니다.": "No results found.",
"아래 서가는 지금 찾고 있는 책과 매입가입니다.": "These shelves show the books we're looking for right now, and what we'll pay for them.",
"찾고 있는 책": "Books We're Looking For",
"표지를 누르면 아래 편지에 제목이 적힙니다": "Click a cover and its title is written into the letter below",
"보내는 이": "From",
"답장 받을 이메일": "Your email for replies",
"팔고 싶은 책 제목": "Title of the book you'd like to sell",
"책 상태": "Condition",
"새 책급": "Like new",
"보통": "Good",
"헌 책": "Worn",
"보통 (읽은 흔적)": "Good (signs of reading)",
"헌 책 (낡거나 흠집)": "Worn (aged or scratched)",
"책에 대해 들려주세요. 판형, 흠집, 사연도 좋습니다.": "Tell us about the book. Its format, its flaws, or its story are all welcome.",
"책 사진 첨부": "Attach photos of the book",
"삭제": "Delete",
"봉인하고 보내기": "Seal and send",
"보내기": "Send",
"급구": "Urgent",
"초판 우대": "First editions preferred",
"지금 찾는 목록에 없는 책입니다. 편지를 보내 주시면 직접 살펴보고 가격을 알려 드리겠습니다.": "That book isn't on our current list. Send us a letter and we'll take a look and let you know a price.",
"팔고 싶은 책 제목을 적어주세요.": "Please enter the title of the book you'd like to sell.",
"답장 받을 이메일을 적어주세요.": "Please enter your email address for replies.",
"편지가 전송되었습니다. (미리보기 — 실제 발송은 연결 후 동작합니다)": "Your letter has been sent. (Preview only: real sending works once it is connected.)",
"번역 완료": "Translated",
"번역 중": "In progress",
"옛날 옛적, 북쪽 바다 너머에": "Long ago, far across the northern sea",
"아주 먼 옛날, 용이 잠든 산기슭에": "Ages ago, at the foot of the mountain where a dragon sleeps",
"오래된 룬 문자가 새겨진 문": "A door carved with ancient runes",
"잊힌 도서관이 하나 있었습니다": "There once was a forgotten library",
"유리로 만든 마법사가 살았습니다": "There lived a wizard made of glass",
"모든 책은 저마다의 언어로 속삭였습니다.": "Every book whispered in a language of its own.",
"별의 언어를 아는 이는 이제 없습니다": "No one now knows the language of the stars",
"끝이 없는 지도가 있었습니다": "There was a map without an end"
};

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function lower(s) { return norm(s).toLowerCase(); }

  var REV = {};
  Object.keys(DICT).forEach(function (k) { REV[lower(DICT[k])] = k; });

  function t(s) { var n = norm(s); return Object.prototype.hasOwnProperty.call(DICT, n) ? DICT[n] : s; }
  function won(x) { return /^[\d,]+원$/.test(x) ? '₩' + x.slice(0, -1) : t(x); }

  var PATTERNS = [
    [/^([\d,]+)원$/, function (m) { return '₩' + m[1]; }],
    [/^매입가 ([\d,]+)원$/, function (m) { return 'Buying price ₩' + m[1]; }],
    [/^(\d+)쪽 · 초판 한정 · 재고 (\d+)권$/, function (m) { return m[1] + ' pages · Limited first edition · ' + m[2] + ' in stock'; }],
    [/^♥ 즐겨찾기 (\d+)$/, function (m) { return '♥ Favorites ' + m[1]; }],
    [/^내 서재 (\d+)(?: · 담음 (\d+))?$/, function (m) { return 'My Library ' + m[1] + (m[2] ? ' · ' + m[2] + ' in cart' : ''); }],
    [/^장바구니 · 결제 대기 (\d+)권$/, function (m) { return 'Cart · awaiting checkout: ' + m[1]; }],
    [/^가지고 있는 책 (\d+)권$/, function (m) { return 'Books you own: ' + m[1]; }],
    [/^주문번호 FL-(\d+)$/, function (m) { return 'Order no. FL-' + m[1]; }],
    [/^찾고 있던 책입니다! 예상 매입가 (.+) \((.+) 기준, 실물을 보고 확정합니다\)$/, function (m) {
      return 'A book we have been looking for! Estimated buying price ' + won(m[1]) + ' (based on “' + t(m[2]) + '” condition; final price confirmed once we see the book)';
    }],
    [/^(.+) 팔기$/, function (m) { return 'Sell “' + t(m[1]) + '”'; }],
    [/^mailto:(.+)\?subject=%EC%B1%85%20%EB%AC%B8%EC%9D%98$/, function (m) { return 'mailto:' + m[1] + '?subject=Book%20inquiry'; }]
  ];

  function tr(s) {
    if (s == null) return s;
    var str = String(s);
    var n = norm(str);
    if (!n || !/[가-힣%]/.test(n)) return str;
    var out;
    if (Object.prototype.hasOwnProperty.call(DICT, n)) out = DICT[n];
    else {
      for (var i = 0; i < PATTERNS.length; i++) {
        var m = PATTERNS[i][0].exec(n);
        if (m) { out = PATTERNS[i][1](m); break; }
      }
    }
    if (out === undefined) return str;
    return /^\s*/.exec(str)[0] + out + /\s*$/.exec(str)[0];
  }

  // English (or Korean) title typed by a visitor -> the Korean original; unknown text is returned unchanged
  function ko(s) { var k = REV[lower(s)]; return k !== undefined ? k : s; }

  var lang = 'kr';
  try {
    var q = /[?&]lang=(kr|en)\b/i.exec(location.search);
    if (q) { lang = q[1].toLowerCase(); try { localStorage.setItem(KEY, lang); } catch (e) {} }
    else lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'kr';
  } catch (e) {}

  var TEXT_SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, TITLE: 1 };
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'href', 'value'];
  var textRec = new WeakMap();
  var attrRec = new WeakMap();

  function skipped(node) {
    for (var el = node.nodeType === 1 ? node : node.parentNode; el && el.nodeType === 1; el = el.parentNode) {
      if (TEXT_SKIP[el.tagName] || el.tagName === 'X-DC' || el.id === 'fl-lang-bar') return true;
    }
    return false;
  }

  function attrSkipped(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentNode) {
      if (e.tagName === 'X-DC' || e.tagName === 'SCRIPT' || e.tagName === 'STYLE' || e.id === 'fl-lang-bar') return true;
    }
    return false;
  }

  function doText(n) {
    var cur = n.nodeValue;
    if (!cur) return;
    var rec = textRec.get(n);
    if (rec && cur === rec.out) {
      if (lang === 'kr') { n.nodeValue = rec.src; textRec.delete(n); }
      return;
    }
    if (rec) textRec.delete(n);
    if (lang !== 'en' || skipped(n)) return;
    var out = tr(cur);
    if (out !== cur) { textRec.set(n, { src: cur, out: out }); n.nodeValue = out; }
  }

  function attrWanted(el, a) {
    if (a === 'value') return el.tagName === 'OPTION' && el.parentNode && el.parentNode.tagName === 'DATALIST';
    if (a === 'href') return el.tagName === 'A';
    return true;
  }

  function doAttr(el, a) {
    if (!attrWanted(el, a)) return;
    var cur = el.getAttribute(a);
    if (cur == null) return;
    var recs = attrRec.get(el);
    var rec = recs && recs[a];
    if (rec && cur === rec.out) {
      if (lang === 'kr') { el.setAttribute(a, rec.src); delete recs[a]; }
      return;
    }
    if (rec) delete recs[a];
    if (lang !== 'en' || attrSkipped(el)) return;
    var out = tr(cur);
    if (out !== cur) {
      if (!recs) { recs = {}; attrRec.set(el, recs); }
      recs[a] = { src: cur, out: out };
      el.setAttribute(a, out);
    }
  }

  function doElement(el) {
    for (var i = 0; i < ATTRS.length; i++) if (el.hasAttribute(ATTRS[i])) doAttr(el, ATTRS[i]);
  }

  function sweep(root) {
    if (!root || (root.nodeType === 1 ? attrSkipped(root) : skipped(root))) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    doElement(root);
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],a[href^="mailto:"],datalist option');
    for (var i = 0; i < els.length; i++) doElement(els[i]);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) doText(n);
  }

  var obs = null;
  function onMutations(list) {
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === 'childList') {
        for (var j = 0; j < m.addedNodes.length; j++) sweep(m.addedNodes[j]);
      } else if (m.type === 'characterData') {
        doText(m.target);
      } else if (m.type === 'attributes') {
        doAttr(m.target, m.attributeName);
      }
    }
    if (obs) obs.takeRecords(); // drop the mutations we caused ourselves
  }

  function sweepAll() { if (document.body) { sweep(document.body); if (obs) obs.takeRecords(); } }

  // ---- the KR / EN switch --------------------------------------------------------------------
  function buildBar() {
    if (document.getElementById('fl-lang-bar')) return;
    var st = document.createElement('style');
    st.textContent =
      'body{padding-top:36px}' +
      '#fl-lang-bar{position:fixed;top:0;left:0;right:0;height:36px;z-index:45;display:flex;justify-content:center;align-items:center;padding:0 clamp(20px,5vw,48px);box-sizing:border-box;background:rgba(13,17,25,.82);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border-bottom:1px solid #222b3d;pointer-events:none}' +
      '#fl-lang-bar .fl-in{width:100%;max-width:1080px;display:flex;justify-content:flex-end}' +
      '#fl-lang-bar .fl-seg{pointer-events:auto;display:inline-flex;border:1px solid #3a4666;border-radius:3px;overflow:hidden}' +
      '#fl-lang-bar button{font:600 12px/1 "Noto Sans KR",sans-serif;letter-spacing:.12em;padding:7px 14px;background:transparent;color:#9aa4b8;border:0;cursor:pointer;min-height:26px}' +
      '#fl-lang-bar button:hover{color:#f1ebdf}' +
      '#fl-lang-bar button[aria-pressed="true"]{background:#e7b56a;color:#0d1119;cursor:default}' +
      '#fl-lang-bar button:focus-visible{outline:2px solid #ffffff;outline-offset:-2px}';
    document.head.appendChild(st);
    var bar = document.createElement('div');
    bar.id = 'fl-lang-bar';
    bar.innerHTML = '<div class="fl-in"><div class="fl-seg" role="group" aria-label="Language / 언어">' +
      '<button type="button" data-lang="kr" aria-label="한국어">KR</button>' +
      '<button type="button" data-lang="en" aria-label="English">EN</button></div></div>';
    bar.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-lang]') : null;
      if (b) setLang(b.getAttribute('data-lang'));
    });
    document.body.appendChild(bar);
    paintBar();
  }

  function paintBar() {
    var bs = document.querySelectorAll('#fl-lang-bar button');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-lang') === lang ? 'true' : 'false');
  }

  function setLang(l) {
    l = l === 'en' ? 'en' : 'kr';
    if (l === lang && document.documentElement.lang) { paintBar(); return; }
    lang = l;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.documentElement.lang = lang === 'en' ? 'en' : 'ko';
    paintBar();
    sweepAll();
    try { window.dispatchEvent(new CustomEvent('fl-lang', { detail: lang })); } catch (e) {}
  }

  window.FL = { tr: function (s) { return lang === 'en' ? tr(s) : s; }, trAlways: tr, ko: ko, setLang: setLang, get lang() { return lang; } };

  function boot() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'ko';
    buildBar();
    obs = new MutationObserver(onMutations);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    sweepAll();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
