const PHONE = '5541999007805'
const DEFAULT_MESSAGE = 'Olá, vim pelo site e gostaria de um atendimento!'

// Mantem window.open: a tag do Google Ads (index.html) conta a conversao ao interceptar essa chamada.
export function openWhatsapp(message = DEFAULT_MESSAGE) {
    window.open(
        `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent(message)}`,
        '_blank'
    )
}
