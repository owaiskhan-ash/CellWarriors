package com.thepauseplay.app.data

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.Json

class CatalogRepository(private val context: Context) {
    private val json = Json {
        ignoreUnknownKeys = true
    }

    @Volatile
    private var cached: List<SeriesData>? = null

    suspend fun loadCatalog(): List<SeriesData> {
        cached?.let { return it }
        return withContext(Dispatchers.IO) {
            cached?.let { return@withContext it }
            val text = context.assets.open("catalog.json").bufferedReader().use { it.readText() }
            val root = json.decodeFromString<CatalogRoot>(text)
            cached = root.series
            root.series
        }
    }
}
