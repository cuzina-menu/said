// القسم | الاسم | وصف | السعر | سعر الدبل | صورة
const SEED = `
برجر|Sweet Smash|لحم بقري مهروس، بصل مكرمل حلو، جبنة أمريكية، مخلل وجرجير. مع بطاطس|160|210|sweet
برجر|Crispy Edge|بصل رفيع مهروس في اللحم بحواف مقرمشة، جبنة أمريكية، مخلل وصوصنا المميز. مع بطاطس|180|230|edge
برجر|Cuzina Shrooms|لحم مهروس، فطر طازج، جبنة إيمنتال سويسرية وصوص الفطر. مع بطاطس|180|230|shrooms
الوجبات|5 Chicken Strips Meal|ستربس + بطاطس + كول سلو + صوص|230||tray
الوجبات|3 Chicken Strips Meal|ستربس + بطاطس + كول سلو + صوص|185||
الوجبات|5 Nashville Chicken Meal|بطاطس + كول سلو + صوص عادي أو إكستريم|260||
الوجبات|3 Nashville Chicken Meal|بطاطس + كول سلو + صوص عادي أو إكستريم|195||
ساندوتشات|Chicken Ranch Sandwich||130|200|chicken
ساندوتشات|Nashville Heat Sandwich|ستربس ناشفيل حار، خس، طماطم، بصل، هالبينو، صوص شيدر ولمسة تكساس|165|180|
ساندوتشات|Classic Crunch Sandwich|ستربس كرسبي، خس، طماطم، رانش كريمي|120|150|
ساندوتشات|Nashville Chicken Wrap|قطع ناشفيل، صوص حار عادي أو إكستريم|120||
ساندوتشات|Hot Honey Chicken|صدور فراخ، مايونيز، خس، جبنة، عسل حار|180||
لودد فرايز|Cheetos Cheese Fries|بطاطس شيتوس ومكس جبن سايحة|100||
لودد فرايز|Chicken Strips Cheesy|بطاطس، ستربس، رانش، شيدر|160||fries
لودد فرايز|Chicken Strips BBQ Fries|بطاطس، ستربس، باربكيو، جبنة|150||
لودد فرايز|Garlic Cheesy Fries|صوص الفريدو، قطع دجاج، مشروم|105||
لودد فرايز|OG|بطاطس، شيدر، صوصنا المميز، فراخ رفيعة، خيار مخلل|160||
لودد فرايز|Cuzina Spot|بطاطس، جبنة، بصل مكرمل، لحم مهروس، تكساس، خيار مخلل|100||
لودد فرايز|Syrian Fries|بطاطس سوري، صوص جبنة، خس، طماطم|50||syrian
باستا|Mac N Cheese Pasta|صوص كريمي غني، شيدر سايحة ولمسة بارميزان|105||pasta
باستا|Nashville Chicken Pasta|دجاج، صوص أمريكي كريمي، ناشفيل عادي أو إكستريم|155||
باستا|Grilled Chicken Cream Pasta|دجاج مشوي طري وصوص كريمي ناعم|155||
باستا|Chicken Alfredo Pasta|صوص الفريدو، دجاج، مشروم|130||
باستا|Chicken Strips Pasta|باستا بقطع الستربس|150||
إضافات|Coleslaw Cup Small||30||
إضافات|Coleslaw Cup Large||40||
إضافات|Fries Pack||30||
إضافات|Mozzarella Sticks||50||
إضافات|Onion Rings||35||
إضافات|Extra Dips||30||
مشروبات|Small Water||10||
مشروبات|Large Water||15||
مشروبات|Pepsi||25||
`.trim().split("\n").map((l,i)=>{const [section,name,description,p,p2,img]=l.split("|");
  return {id:i+1,section,name,description,price:+p,price2:p2?+p2:null,image:img?`images/${img}.jpg`:null,hidden:false,sort:(i+1)*10};});
const INFO = {id:1,phone:"01156885626",whatsapp:"01156885626",address:"نادي طلائع الزيتون",facebook:"https://www.facebook.com/share/1FuygzGQ3w/"};
const db = SUPABASE_URL && SUPABASE_KEY ? supabase.createClient(SUPABASE_URL,SUPABASE_KEY) : null;
const esc = s => String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
