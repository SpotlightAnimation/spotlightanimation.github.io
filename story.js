// Сюжет редактируется отдельно от движка. ID сцен должны быть уникальными.
window.STORY={start:"intro",scenes:{
intro:{speaker:"Система",text:"Добро пожаловать. Я рада, что ты наконец здесь.",background:"dusk",character:"system",next:"intro2"},
intro2:{speaker:"Система",text:"Пока это лишь маленькая сцена — но именно с неё начинается наша история.",character:"system",next:"question"},
question:{speaker:"Система",text:"Как думаешь, что нам стоит сделать в первую очередь?",character:"system",choices:[
{text:"Осмотреться вокруг",next:"look",set:{curiosity:1}},
{text:"Поговорить с Системой",next:"talk",set:{trust:1}}
]},
look:{speaker:"Система",text:"Любопытство — хорошее качество. Здесь ещё многое предстоит открыть.",background:"morning",character:"system",next:"end"},
talk:{speaker:"Система",text:"Конечно. Я отвечу на твои вопросы. По крайней мере, на те, на которые смогу.",background:"night",character:"system",next:"end"},
end:{speaker:"Система",text:"На этом демонстрационная сцена заканчивается. Дальше мы сможем написать твою настоящую историю.",character:"system",choices:[{text:"Начать сначала",next:"intro"}]}
}};