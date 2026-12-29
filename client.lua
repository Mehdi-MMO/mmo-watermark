if Config.showWatermark then
    CreateThread(function()
        local items = {}

        if Config.logoEnabled then
            items[#items + 1] = { name = 'logo', opacity = Config.logoOpacity }
        end

        if Config.nameEnabled then
            items[#items + 1] = { name = 'name', opacity = Config.textOpacity }
        end

        if Config.linkEnabled then
            items[#items + 1] = { name = 'link', opacity = Config.textOpacity }
        end

        if #items == 0 then return end

        Wait(1000)
        SendNuiMessage(json.encode {
            type = 'config',
            nametext = Config.name,
            linktext = Config.link,
            nameColor = Config.nameColor,
            linkColor = Config.linkColor,
            logoLink = Config.logoLink,
            logoSize = Config.logoSize
        })
        Wait(2000)
        while true do
            for _, item in ipairs(items) do
                SendNuiMessage(json.encode {
                    type = 'show',
                    item = item.name,
                    opacity = item.opacity
                })

                Wait(Config.cycleTime * 1000)
                Wait(1000)
            end

            if Config.restTime > 0 then
                SendNuiMessage(json.encode {
                    type = 'show',
                    item = 'none'
                })

                Wait(Config.restTime * 1000)
            end
        end
    end)
end